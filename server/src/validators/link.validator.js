import { z } from "zod";
import {
  ALIAS_MIN_LENGTH,
  ALIAS_MAX_LENGTH,
  RESERVED_ALIASES,
} from "../constants.js";
import { normalizeUrl } from "../utils/shortCode.js";

const ALIAS_REGEX = /^[a-zA-Z0-9_-]+$/;
const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;

const urlSchema = z
  .string({ error: "Destination URL is required" })
  .trim()
  .min(1, "Destination URL is required")
  .transform(normalizeUrl)
  .refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return (
          ["http:", "https:"].includes(parsed.protocol) &&
          parsed.hostname.includes(".")
        );
      } catch {
        return false;
      }
    },
    { message: "Enter a valid http:// or https:// URL" }
  );

const aliasSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(
    ALIAS_MIN_LENGTH,
    `Alias must be at least ${ALIAS_MIN_LENGTH} characters`
  )
  .max(
    ALIAS_MAX_LENGTH,
    `Alias must be at most ${ALIAS_MAX_LENGTH} characters`
  )
  .regex(
    ALIAS_REGEX,
    "Alias can only contain letters, numbers, hyphens, and underscores"
  )
  .refine((val) => !RESERVED_ALIASES.includes(val), {
    message: "This alias is reserved and cannot be used",
  });

const futureDateSchema = z
  .string()
  .trim()
  .refine((val) => !Number.isNaN(Date.parse(val)), {
    message: "expiresAt must be a valid ISO date string",
  })
  .refine((val) => new Date(val).getTime() > Date.now(), {
    message: "expiresAt must be a future date",
  })
  .transform((val) => new Date(val));

export const createLinkSchema = z.object({
  originalUrl: urlSchema,
  customAlias: aliasSchema.optional(),
  title: z
    .string()
    .trim()
    .max(120, "Title must be at most 120 characters")
    .optional(),
  expiresAt: z.union([futureDateSchema, z.null()]).optional(),
});

export const updateLinkSchema = z
  .object({
    originalUrl: urlSchema.optional(),
    shortCode: aliasSchema.optional(),
    title: z
      .string()
      .trim()
      .max(120, "Title must be at most 120 characters")
      .optional(),
    isActive: z.boolean().optional(),
    expiresAt: z.union([futureDateSchema, z.null()]).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update",
  });

export const linkIdParamSchema = z.object({
  id: z.string().regex(OBJECT_ID_REGEX, "Invalid link ID"),
});

export const shortCodeParamSchema = z.object({
  shortCode: z
    .string()
    .trim()
    .toLowerCase()
    .min(ALIAS_MIN_LENGTH, "Invalid short code")
    .max(ALIAS_MAX_LENGTH, "Invalid short code")
    .regex(ALIAS_REGEX, "Invalid short code"),
});

export const listLinksQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(100).optional(),
  status: z.enum(["all", "active", "paused"]).default("all"),
});
