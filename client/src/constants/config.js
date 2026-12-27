const rawApiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'
const rawShortUrl = import.meta.env.VITE_SHORT_BASE_URL || 'http://localhost:8000'

export const APP_CONFIG = {
  NAME: 'mino',
  TAGLINE: 'Developer-first URL shortener',
  API_BASE_URL: rawApiUrl.replace(/\/+$/, ''),
  SHORT_BASE_URL: rawShortUrl.replace(/\/+$/, ''),
  SHORT_DOMAIN: rawShortUrl.replace(/\/+$/, ''),
  ALIAS_MIN_LENGTH: 3,
  ALIAS_MAX_LENGTH: 32,
  DEFAULT_CODE_LENGTH: 6,
}

export const STORAGE_KEYS = {
  THEME: 'mino_theme',
  INTRO_SEEN: 'mino_intro_seen',
}
