import { z } from "zod";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_-]+$/;

export const registerSchema = z.object({
  username: z
    .string({ error: "Username is required" })
    .trim()
    .toLowerCase()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters")
    .regex(
      USERNAME_REGEX,
      "Username can only contain letters, numbers, hyphens, and underscores"
    ),
  fullName: z
    .string({ error: "Full name is required" })
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Full name must be at most 80 characters"),
  email: z
    .string({ error: "Email is required" })
    .trim()
    .toLowerCase()
    .regex(EMAIL_REGEX, "Enter a valid email address"),
  password: z
    .string({ error: "Password is required" })
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password must be at most 128 characters"),
});

export const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .regex(EMAIL_REGEX, "Enter a valid email address")
      .optional(),
    username: z.string().trim().toLowerCase().min(1).optional(),
    password: z
      .string({ error: "Password is required" })
      .min(1, "Password is required"),
  })
  .refine((data) => Boolean(data.email || data.username), {
    message: "Either email or username is required",
    path: ["email"],
  });

export const refreshTokenSchema = z.object({
  refreshToken: z.string().trim().min(1).optional(),
});

export const changePasswordSchema = z.object({
  oldPassword: z
    .string({ error: "Current password is required" })
    .min(1, "Current password is required"),
  newPassword: z
    .string({ error: "New password is required" })
    .min(6, "New password must be at least 6 characters")
    .max(128, "New password must be at most 128 characters"),
});

export const updateProfileSchema = z.object({
  fullName: z
    .string({ error: "Full name is required" })
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(80, "Full name must be at most 80 characters"),
  email: z
    .string({ error: "Email is required" })
    .trim()
    .toLowerCase()
    .regex(EMAIL_REGEX, "Enter a valid email address"),
});
