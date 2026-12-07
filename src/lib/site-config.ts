/**
 * Central place for the contact + brand details that are reused across
 * every page. Keeping the WhatsApp number here means a single edit
 * updates the header, footer, floating button and every CTA on the site.
 */

/** Canonical production origin (www is the primary host; apex 308-redirects here). */
export const SITE_URL = "https://www.ganges.world";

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
    sourcing:
        "Hi Ganges! I want to source a product from India. Here is what I am looking for:",
    custom:
        "Hi Ganges! I want something custom-made in India. Here are my requirements:",
    bulk: "Hi Ganges! I am interested in bulk / B2B sourcing from India.",
    country: (name: string) =>
        `Hi Ganges! I am in ${name} and I want to shop and ship from India.`,
    countrySourcing: (name: string) =>
        `Hi Ganges! I am in ${name} and I need a sourcing agent in India for the following products:`,
} as const;

export const SUPPORT_EMAIL = "support@ganges.world";
export const PHONE_MOBILE = "+918209893843";
export const PHONE_LANDLINE = "+9101413671932";
