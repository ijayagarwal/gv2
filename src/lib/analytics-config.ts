/**
 * Analytics and search-console configuration, read from environment
 * variables at build time. See README.md → "Analytics & Search Console".
 *
 *   NEXT_PUBLIC_GA_MEASUREMENT_ID   GA4 measurement ID. Defaults to the ID the
 *                                   site already used, so tracking never
 *                                   silently stops. Set it to "off" to disable.
 *   GOOGLE_SITE_VERIFICATION        Search Console HTML-tag verification token
 *   BING_SITE_VERIFICATION          Bing Webmaster Tools msvalidate.01 token
 */
const LEGACY_GA_ID = "G-W0MEZZ4N1K";

const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
export const GA_MEASUREMENT_ID: string | null = rawGaId === "off" ? null : rawGaId || LEGACY_GA_ID;

export const GOOGLE_SITE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;
export const BING_SITE_VERIFICATION = process.env.BING_SITE_VERIFICATION?.trim() || undefined;

/** Domains that share one GA4 session (cross-domain measurement with the dashboard). */
export const LINKED_DOMAINS = ["ganges.world", "www.ganges.world", "dashboard.ganges.world"];

/**
 * Custom GA4 events sent by src/components/analytics/click-tracker.tsx.
 * Mark sign_up_click, whatsapp_click and source_from_india_click as key
 * events (conversions) in GA4 → Admin → Events.
 */
export const ANALYTICS_EVENTS = {
    signUp: "sign_up_click",
    whatsApp: "whatsapp_click",
    sourceFromIndia: "source_from_india_click",
    blogCta: "blog_cta_click",
} as const;
