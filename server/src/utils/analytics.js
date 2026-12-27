export function getDeviceType(userAgent = "") {
  if (/Tablet|iPad/i.test(userAgent)) return "Tablet";
  if (/Mobi|Android/i.test(userAgent)) return "Mobile";
  return "Desktop";
}

export function getReferrerSource(referrerHeader = "") {
  const raw = String(referrerHeader || "").trim();
  if (!raw) return "Direct";

  try {
    return new URL(raw).hostname.replace(/^www\./i, "") || "Direct";
  } catch {
    return "Direct";
  }
}

export function getTodayDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}
