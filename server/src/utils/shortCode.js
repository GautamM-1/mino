import { randomInt } from "crypto";
import { SHORT_CODE_CHARS, DEFAULT_CODE_LENGTH } from "../constants.js";

export function generateShortCode(length = DEFAULT_CODE_LENGTH) {
  let code = "";
  for (let i = 0; i < length; i += 1) {
    code += SHORT_CODE_CHARS[randomInt(SHORT_CODE_CHARS.length)];
  }
  return code;
}

export function normalizeUrl(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function deriveTitleFromUrl(url) {
  try {
    return new URL(url).hostname.replace(/^www\./i, "");
  } catch {
    return "Shortened Link";
  }
}
