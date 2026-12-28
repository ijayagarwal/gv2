/**
 * Central place for the contact + brand details that are reused across
 * every page. Keeping the WhatsApp number here means a single edit
 * updates the header, footer, floating button and every CTA on the site.
 */

/** Canonical production origin (www is the primary host; apex 308-redirects here). */
export const SITE_URL = "https://www.ganges.world";
export const SITE_NAME = "Ganges";
export const DASHBOARD_URL = "https://dashboard.ganges.world";
/**
 * TEMPORARY (2026-12-18): the dashboard is under maintenance. While true, every
 * link to the dashboard (Sign In, Sign Up, "Get your free Indian address"…)
 * opens a WhatsApp notice instead. Set to false when the dashboard is back.
 */
export const DASHBOARD_MAINTENANCE = true;
export const HAAT_URL = "https://haatglobal.com/";

/**
 * The one-sentence "entity" description of Ganges. Reused verbatim in
 * schema.org markup, llms.txt and page copy so search engines and AI
 * assistants see a single consistent description of the company.
 * Every claim here is already stated elsewhere on the site.
 */
export const BRAND_DESCRIPTION =
    "Ganges is an India-to-world cross-border shopping and sourcing service based in Jaipur and Delhi, India. " +
    "It gives international customers a free virtual Indian address to shop Indian online stores, " +
    "receives and consolidates their parcels, and ships them worldwide — and acts as a sourcing agent " +
    "that finds, custom-makes, inspects and exports products from Indian makers.";

/** Official social profiles (used in the footer and Organization `sameAs`). */
export const SOCIAL_PROFILES = {
    instagram: "https://instagram.com/gangesofficial",
    linkedin: "https://linkedin.com/company/gangesofficial",
    x: "https://x.com/Gangesofficial",
    facebook: "https://facebook.com/people/Ganges/61583564062540/",
} as const;

/** Legal operator of the Ganges brand (owner-confirmed 2026-12-08; stated in /terms). */
export const LEGAL_NAME = "JAY PARAS AGENCIES";
export const LEGAL_FORM = "sole proprietorship";

/** Cities Ganges operates from (owner-confirmed 2026-12-18). The legal registered office stays in LOCATION. */
export const OFFICE_CITIES = ["Jaipur", "Delhi"] as const;
export const OFFICES_DISPLAY = "Jaipur and Delhi";

/** Registered office of the legal entity (as stated in /terms). */
export const LOCATION = {
    street: "Agra Road",
    city: "Jaipur",
    region: "Rajasthan",
    country: "India",
    countryCode: "IN",
} as const;

// TODO(owner): confirm founding month — the site only says "late 2025".
export const FOUNDING_YEAR = "2025";
export const FOUNDED_DISPLAY = "late 2025";

/**
 * Sourcing Agent Service fee, as a percentage of the product cost only
 * (owner-confirmed 2026-12-27). The single source for every page, FAQ,
 * structured data and llms file that states the fee.
 *  - Not charged on international shipping, customs duties or taxes (billed separately).
 *  - Quotes are free; the fee is paid with the product cost after the customer approves the quote.
 *  - The repeat rate applies to the same customer's second and all later sourcing orders, with no expiry.
 *  - Applies only to the Sourcing Agent Service, not to Proxy Shopping.
 */
export const SOURCING_FEE_FIRST_ORDER = 15;
export const SOURCING_FEE_REPEAT_ORDER = 10;

/** Support hours on WhatsApp, phone and email (owner-confirmed 2026-12-28). */
export const SUPPORT_HOURS = "8:00–23:00 IST, 7 days a week";
/** The same hours for structured data, with the India time offset. */
export const SUPPORT_OPENS = "08:00:00+05:30";
export const SUPPORT_CLOSES = "23:00:00+05:30";

/** Delivery time worldwide (owner-confirmed 2026-12-28). */
export const DELIVERY_TIME = "3–6 days";

/** Free storage period in the India warehouse (owner-confirmed 2026-12-08; matches /refund). */
export const FREE_STORAGE_DAYS = 20;

// TODO(owner): confirm the current figure and the date it was counted.
export const PARCELS_DELIVERED = 197;

export const WHATSAPP_NUMBER = "918209893843";
export const WHATSAPP_DISPLAY = "+91 82098 93843";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/** Builds a wa.me link, optionally pre-filling the chat with a message. */
export function whatsappLink(message?: string) {
    return message ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL;
}

/** Ready-made openers so each CTA starts the chat with useful context. */
export const WHATSAPP_MESSAGES = {
    general: "Hi Ganges! I would like to know more about shopping and shipping from India.",
    support: "Hi Ganges! I need help with my shipment.",
    dashboardMaintenance: "Hi Ganges! I wanted to sign in / sign up, but the dashboard is under maintenance. Can you help me?",
    sourcing:
        "Hi Ganges! I want to source a product from India. Here is what I am looking for:",
    custom:
        "Hi Ganges! I want something custom-made in India. Here are my requirements:",
    bulk: "Hi Ganges! I am interested in bulk / B2B sourcing from India.",
    country: (name: string) =>
        `Hi Ganges! I am in ${name} and I want to shop and ship from India.`,
    countrySourcing: (name: string) =>
        `Hi Ganges! I am in ${name} and I need a sourcing agent in India for the following products:`,
    howItWorks: "Hi Ganges! I want to shop from Indian stores and ship to my country. How do I start?",
    store: (store: string) => `Hi Ganges! I want to buy from ${store} and ship it to my country.`,
    itemCheck: "Hi Ganges! Can I ship this item from India?",
    faq: "Hi Ganges! I have a question that I could not find in your FAQ:",
    guide: (url: string) => `Hi Ganges! I have a question about your guide: ${url}`,
} as const;

export const SUPPORT_EMAIL = "support@ganges.world";
export const PHONE_MOBILE = "+918209893843";
export const PHONE_LANDLINE = "+9101413671932";
