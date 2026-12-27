import mongoose, { Schema } from "mongoose";

const dailyClickSchema = new Schema(
  {
    date: {
      type: String,
      required: true,
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const referrerSchema = new Schema(
  {
    source: {
      type: String,
      required: true,
    },
    count: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const linkSchema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },
    shortCode: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    originalUrl: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      default: "",
      trim: true,
    },
    clicks: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    lastClickedAt: {
      type: Date,
      default: null,
    },
    analytics: {
      daily: {
        type: [dailyClickSchema],
        default: [],
      },
      referrers: {
        type: [referrerSchema],
        default: [],
      },
      devices: {
        Desktop: { type: Number, default: 0 },
        Mobile: { type: Number, default: 0 },
        Tablet: { type: Number, default: 0 },
      },
    },
  },
  {
    timestamps: true,
  }
);

linkSchema.index({ owner: 1, createdAt: -1 });

export const Link = mongoose.model("Link", linkSchema);
