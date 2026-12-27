import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { Link } from "../models/link.model.js";
import { MAX_CODE_GENERATION_ATTEMPTS } from "../constants.js";
import {
  generateShortCode,
  deriveTitleFromUrl,
} from "../utils/shortCode.js";
import {
  getDeviceType,
  getReferrerSource,
  getTodayDateKey,
} from "../utils/analytics.js";

function withShortUrl(linkDoc) {
  const baseUrl = (process.env.BASE_URL || "http://localhost:8000").replace(
    /\/+$/,
    ""
  );
  const obj =
    typeof linkDoc.toObject === "function" ? linkDoc.toObject() : { ...linkDoc };
  return {
    ...obj,
    shortUrl: `${baseUrl}/${obj.shortCode}`,
  };
}

async function generateUniqueShortCode() {
  for (let attempt = 0; attempt < MAX_CODE_GENERATION_ATTEMPTS; attempt += 1) {
    const candidate = generateShortCode();
    const exists = await Link.exists({ shortCode: candidate });
    if (!exists) return candidate;
  }
  throw new ApiError(500, "Could not generate a unique short code. Try again.");
}

async function recordClickAnalytics(linkId, req) {
  const today = getTodayDateKey();
  const device = getDeviceType(req.get("user-agent"));
  const referrer = getReferrerSource(req.get("referer") || req.get("referrer"));

  const now = new Date();

  const baseUpdate = {
    $inc: {
      clicks: 1,
      [`analytics.devices.${device}`]: 1,
    },
    $set: {
      lastClickedAt: now,
    },
  };

  const dailyResult = await Link.updateOne(
    { _id: linkId, "analytics.daily.date": today },
    {
      ...baseUpdate,
      $inc: {
        ...baseUpdate.$inc,
        "analytics.daily.$.clicks": 1,
      },
    }
  );

  if (dailyResult.matchedCount === 0) {
    await Link.updateOne(
      { _id: linkId },
      {
        ...baseUpdate,
        $push: {
          "analytics.daily": { date: today, clicks: 1 },
        },
      }
    );
  }

  const refResult = await Link.updateOne(
    { _id: linkId, "analytics.referrers.source": referrer },
    {
      $inc: {
        "analytics.referrers.$.count": 1,
      },
    }
  );

  if (refResult.matchedCount === 0) {
    await Link.updateOne(
      { _id: linkId },
      {
        $push: {
          "analytics.referrers": { source: referrer, count: 1 },
        },
      }
    );
  }
}

const createLink = asyncHandler(async (req, res) => {
  const { originalUrl, customAlias, title, expiresAt = null } = req.body;

  let shortCode;
  if (customAlias) {
    const existing = await Link.exists({ shortCode: customAlias });
    if (existing) {
      throw new ApiError(409, `Alias "${customAlias}" is already taken`);
    }
    shortCode = customAlias;
  } else {
    shortCode = await generateUniqueShortCode();
  }

  const link = await Link.create({
    owner: req.user?._id || null,
    shortCode,
    originalUrl,
    title: title || deriveTitleFromUrl(originalUrl),
    expiresAt,
  });

  return res
    .status(201)
    .json(
      new ApiResponse(201, withShortUrl(link), "Short link created successfully")
    );
});

const getLinks = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search, status = "all" } =
    req.validatedQuery || {};

  const filter = { owner: req.user._id };

  if (status === "active") filter.isActive = true;
  if (status === "paused") filter.isActive = false;

  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");
    filter.$or = [{ shortCode: regex }, { originalUrl: regex }, { title: regex }];
  }

  const skip = (page - 1) * limit;

  const [links, total] = await Promise.all([
    Link.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Link.countDocuments(filter),
  ]);

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        links: links.map(withShortUrl),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit) || 1,
        },
      },
      "Links fetched successfully"
    )
  );
});

const getLinkById = asyncHandler(async (req, res) => {
  const link = await Link.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!link) {
    throw new ApiError(404, "Link not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, withShortUrl(link), "Link fetched successfully"));
});

const updateLink = asyncHandler(async (req, res) => {
  const link = await Link.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!link) {
    throw new ApiError(404, "Link not found");
  }

  const { originalUrl, shortCode, title, isActive, expiresAt } = req.body;

  if (shortCode && shortCode !== link.shortCode) {
    const taken = await Link.exists({ shortCode, _id: { $ne: link._id } });
    if (taken) {
      throw new ApiError(409, `Alias "${shortCode}" is already taken`);
    }
    link.shortCode = shortCode;
  }

  if (originalUrl !== undefined) link.originalUrl = originalUrl;
  if (title !== undefined) link.title = title;
  if (isActive !== undefined) link.isActive = isActive;
  if (expiresAt !== undefined) link.expiresAt = expiresAt;

  await link.save();

  return res
    .status(200)
    .json(new ApiResponse(200, withShortUrl(link), "Link updated successfully"));
});

const deleteLink = asyncHandler(async (req, res) => {
  const deleted = await Link.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!deleted) {
    throw new ApiError(404, "Link not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Link deleted successfully"));
});

const redirectShortCode = asyncHandler(async (req, res) => {
  const { shortCode } = req.params;

  const link = await Link.findOne({ shortCode });

  if (!link) {
    throw new ApiError(404, "Short link not found");
  }

  if (!link.isActive) {
    throw new ApiError(410, "This short link has been paused");
  }

  if (link.expiresAt && link.expiresAt.getTime() < Date.now()) {
    throw new ApiError(410, "This short link has expired");
  }

  await recordClickAnalytics(link._id, req);

  return res.redirect(302, link.originalUrl);
});

export {
  createLink,
  getLinks,
  getLinkById,
  updateLink,
  deleteLink,
  redirectShortCode,
};
