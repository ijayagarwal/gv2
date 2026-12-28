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

/** Hosts where Google Analytics runs. Localhost and preview deployments are never counted. */
export const LIVE_HOSTS = ["www.ganges.world", "ganges.world"];

/**
 * Custom GA4 events, sent by src/components/analytics/click-tracker.tsx and
 * the enquiry form. Each carries page_path, service, cta_location and
 * page_country. Mark generate_lead, whatsapp_click, email_click, phone_click
 * and sign_up_click as key events (conversions) in GA4 → Admin → Events.
 */
export const ANALYTICS_EVENTS = {
    signUp: "sign_up_click",
    /** A sign-up link clicked while the maintenance popup blocks the dashboard. */
    signUpBlocked: "sign_up_blocked",
    whatsApp: "whatsapp_click",
    email: "email_click",
    phone: "phone_click",
    sourceFromIndia: "source_from_india_click",
    blogCta: "blog_cta_click",
    enquiryStart: "enquiry_form_start",
    /** Enquiry delivered. GA4's recommended name for a new lead. */
    enquirySent: "generate_lead",
    enquiryError: "enquiry_form_error",
} as const;
