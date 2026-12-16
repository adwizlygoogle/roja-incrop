// Ad-click attribution + Google Ads helpers (browser only).

// Google Ads account tag. Env vars override these (set them on the host if they change).
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18387124235";
// Conversion label of the "Lead" action: the part after the slash in send_to: 'AW-.../<label>'.
export const ADS_CONVERSION_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "";

const ATTR_KEY = "roja_attribution";
export const LEAD_KEY = "roja_lead";

const PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

/** Save gclid / UTM params from the landing URL so they survive scrolling and reloads. */
export function captureAttribution() {
  try {
    const url = new URL(window.location.href);
    const found = {};
    for (const p of PARAMS) {
      const v = url.searchParams.get(p);
      if (v) found[p] = v.slice(0, 500);
    }
    const stored = JSON.parse(localStorage.getItem(ATTR_KEY) || "null");
    if (Object.keys(found).length) {
      // A new ad click replaces the old one.
      localStorage.setItem(
        ATTR_KEY,
        JSON.stringify({ ...found, landing_page: url.href, referrer: document.referrer || "", ts: Date.now() })
      );
    } else if (!stored) {
      localStorage.setItem(
        ATTR_KEY,
        JSON.stringify({ landing_page: url.href, referrer: document.referrer || "", ts: Date.now() })
      );
    }
  } catch {
    /* storage blocked: ignore */
  }
}

export function getAttribution() {
  try {
    const a = JSON.parse(localStorage.getItem(ATTR_KEY) || "null") || {};
    // gclid is valid for 90 days.
    if (a.ts && Date.now() - a.ts > 90 * 24 * 3600 * 1000) return {};
    const { ts, ...rest } = a;
    return rest;
  } catch {
    return {};
  }
}

export function gtag() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  // gtag needs the real `arguments` object.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}
