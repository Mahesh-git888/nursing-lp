// Google Ads conversion tracking.
//
// The Unbounce pages fire their conversion from a snippet in the <head> of a
// separate thank-you page, so it runs on page load. This site now mirrors that:
// a successful submit redirects to /thank-you, and the conversion fires there.
// That gives Hiveminds a stable URL to build a trigger against, and it means a
// conversion can only be recorded after the lead actually reached ops.
//
// Both values are unset by default, so nothing fires until Ads is configured.
//   NEXT_PUBLIC_GOOGLE_ADS_ID     the account, e.g. AW-782847739
//   NEXT_PUBLIC_GOOGLE_ADS_LABEL  the conversion action label from Google Ads

export const ADS_ID = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "").trim();
export const ADS_LABEL = (process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL ?? "").trim();
export const ADS_READY = ADS_ID.length > 0 && ADS_LABEL.length > 0;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Fires the Ads conversion for a submitted lead. Safe to call when Ads is not
    configured or gtag has not loaded: it simply does nothing. */
export function trackLeadConversion() {
  if (typeof window === "undefined") return false;
  if (!ADS_READY) return false;
  if (typeof window.gtag !== "function") return false;
  window.gtag("event", "conversion", { send_to: `${ADS_ID}/${ADS_LABEL}` });
  return true;
}
