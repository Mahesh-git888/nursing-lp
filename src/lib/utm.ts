// Client-side ad attribution.
//
// Tracking params are read from the URL on first visit and stored in a
// first-party cookie for 30 days, so someone who clicks an ad on Monday and
// submits on Friday still carries Monday's gclid to the lead.

export type LeadAttribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  msclkid?: string;
  fbclid?: string;
  referrer?: string;
  landing_path?: string;
  landing_at?: string;
};

export const ATTRIBUTION_COOKIE = "portea_nursing_attribution_v1";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

const TRACKED: Array<keyof LeadAttribution> = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
  "gclid", "gbraid", "wbraid", "msclkid", "fbclid",
];

function writeCookie(value: string) {
  if (typeof document === "undefined") return;
  const secure = typeof window !== "undefined" && window.location.protocol === "https:";
  const parts = [
    `${ATTRIBUTION_COOKIE}=${encodeURIComponent(value)}`,
    "Path=/",
    `Max-Age=${THIRTY_DAYS}`,
    "SameSite=Lax",
  ];
  if (secure) parts.push("Secure");
  document.cookie = parts.join("; ");
}

function readCookie(): string | null {
  if (typeof document === "undefined") return null;
  for (const raw of document.cookie ? document.cookie.split(";") : []) {
    const [name, ...rest] = raw.trim().split("=");
    if (name === ATTRIBUTION_COOKIE) {
      try { return decodeURIComponent(rest.join("=")); } catch { return null; }
    }
  }
  return null;
}

export function readAttribution(): LeadAttribution {
  const raw = readCookie();
  if (!raw) return {};
  try { return JSON.parse(raw) as LeadAttribution; } catch { return {}; }
}

/** Called once on mount. Keeps first-touch: only overwrites when the current
    URL actually carries tracking params. */
export function captureAttributionFromUrl(): LeadAttribution {
  if (typeof window === "undefined") return {};
  const url = new URL(window.location.href);
  const next: LeadAttribution = {};
  for (const key of TRACKED) {
    const v = url.searchParams.get(key);
    if (v) next[key] = v;
  }
  if (!TRACKED.some((k) => next[k])) return readAttribution();

  next.referrer = document.referrer || undefined;
  next.landing_path = url.pathname;
  next.landing_at = new Date().toISOString();
  try { writeCookie(JSON.stringify(next)); } catch { /* cookies disabled */ }
  return next;
}
