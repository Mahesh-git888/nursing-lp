// Canonical origin for this site. Set NEXT_PUBLIC_SITE_URL in Vercel to
// override per environment.

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://caregiver.portea.com";
