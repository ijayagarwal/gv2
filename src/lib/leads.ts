/**
 * Works out what a lead is about: which service, which country page, and
 * which WhatsApp opener fits the page the visitor is on. Used by the click
 * tracker, the enquiry form and the header, footer and floating buttons.
 */
import { COUNTRIES } from "@/lib/country-data";
import { SITE_URL, WHATSAPP_MESSAGES } from "@/lib/site-config";

/** `support` is an existing customer and `general` is unknown: neither is a sales lead for one service. */
export type LeadService = "sourcing" | "b2b" | "proxy" | "support" | "general";

const COUNTRY_GUIDE = /^\/blog\/ship-from-india-to-(.+)-guide$/;

function cleanPath(path: string): string {
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

function countryFor(path: string) {
    const p = cleanPath(path);
    const slug = COUNTRY_GUIDE.exec(p)?.[1] ?? p.slice(1);
    return COUNTRIES.find((c) => c.slug === slug);
}

/** Country slug for a country page ("/usa") or its shipping guide; otherwise undefined. */
export function pageCountry(path: string): string | undefined {
    return countryFor(path)?.slug;
}

/** Service named by a WhatsApp opener, or null when the text does not say. */
export function serviceFromMessage(message: string): LeadService | null {
    // Page links in the message must not count ("/blog/sourcing-…").
    const text = message.replace(/https?:\/\/\S+/g, " ");
    if (/\bhelp with my shipment\b/i.test(text)) return "support";
    if (/\b(bulk|b2b)\b/i.test(text)) return "b2b";
    if (/\bsourc(e|ing)\b|\bcustom-made\b/i.test(text)) return "sourcing";
    if (/\b(shop|ship|buy|sign (in|up))\b/i.test(text)) return "proxy";
    return null;
}

/** Service a page is about, judged by its address. Blog posts say it in the markup instead (data-page-service). */
export function serviceFromPath(path: string): LeadService {
    const p = cleanPath(path);
    if (p === "/sourcing") return "sourcing";
    if (countryFor(p) || p === "/how-it-works" || p === "/prohibited-items" || p.startsWith("/shop-india")) return "proxy";
    return "general";
}

/** WhatsApp opener for buttons that appear on every page (header, footer, floating button). */
export function pageWhatsAppMessage(path: string): string {
    const p = cleanPath(path);
    if (p === "/sourcing") return WHATSAPP_MESSAGES.sourcing;
    if (p === "/how-it-works") return WHATSAPP_MESSAGES.howItWorks;
    if (p === "/faq" || p === "/glossary") return WHATSAPP_MESSAGES.faq;
    if (p === "/prohibited-items") return WHATSAPP_MESSAGES.itemCheck;
    if (p === "/terms" || p === "/privacy" || p === "/refund") return WHATSAPP_MESSAGES.support;
    if (p.startsWith("/shop-india")) return WHATSAPP_MESSAGES.store("an Indian online store");
    if (/^\/blog\/[^/]+$/.test(p)) return WHATSAPP_MESSAGES.guide(`${SITE_URL}${p}`);
    const country = countryFor(p);
    return country ? WHATSAPP_MESSAGES.country(country.nameInSentence ?? country.name) : WHATSAPP_MESSAGES.general;
}
