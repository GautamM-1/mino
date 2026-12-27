import { z } from 'zod'
import { APP_CONFIG } from '@/constants/config'

const ALIAS_REGEX = /^[a-zA-Z0-9_-]+$/
const RESERVED_ALIASES = [
  'login',
  'register',
  'dashboard',
  'profile',
  'analytics',
  'api',
  'docs',
  'health',
]

function normalizeUrl(raw) {
  const trimmed = String(raw || '').trim()
  if (!trimmed) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

const urlSchema = z
  .string()
  .trim()
  .min(1, 'Destination URL is required.')
  .transform(normalizeUrl)
  .refine(
    (value) => {
      try {
        const parsed = new URL(value)
        return (
          ['http:', 'https:'].includes(parsed.protocol) &&
          parsed.hostname.includes('.')
        )
      } catch {
        return false
      }
    },
    { message: 'Enter a valid http:// or https:// URL.' }
  )

const aliasSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(
    APP_CONFIG.ALIAS_MIN_LENGTH,
    `Alias must be at least ${APP_CONFIG.ALIAS_MIN_LENGTH} characters.`
  )
  .max(
    APP_CONFIG.ALIAS_MAX_LENGTH,
    `Alias must be at most ${APP_CONFIG.ALIAS_MAX_LENGTH} characters.`
  )
  .regex(
    ALIAS_REGEX,
    'Alias can only contain letters, numbers, hyphens, and underscores.'
  )
  .refine((val) => !RESERVED_ALIASES.includes(val), {
    message: 'This alias is reserved and cannot be used.',
  })

const optionalExpirySchema = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val ? new Date(val).toISOString() : null))
  .refine((val) => val === null || !Number.isNaN(Date.parse(val)), {
    message: 'Enter a valid expiry date.',
  })
  .refine((val) => val === null || new Date(val).getTime() > Date.now(), {
    message: 'Expiry date must be in the future.',
  })

export const createLinkSchema = z.object({
  originalUrl: urlSchema,
  customAlias: z
    .string()
    .trim()
    .optional()
    .transform((val) => val || undefined)
    .pipe(aliasSchema.optional()),
  title: z
    .string()
    .trim()
    .max(120, 'Title must be at most 120 characters.')
    .optional()
    .transform((val) => val || undefined),
  expiresAt: optionalExpirySchema,
})

export const updateLinkSchema = z.object({
  title: z
    .string()
    .trim()
    .max(120, 'Title must be at most 120 characters.')
    .optional(),
  originalUrl: urlSchema,
  shortCode: aliasSchema,
  expiresAt: optionalExpirySchema,
})
