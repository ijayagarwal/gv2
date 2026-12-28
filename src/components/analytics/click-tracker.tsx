"use client";

import { useEffect } from "react";
import { ANALYTICS_EVENTS } from "@/lib/analytics-config";
import { serviceFromMessage, type LeadService } from "@/lib/leads";
import { DASHBOARD_MAINTENANCE, SUPPORT_EMAIL, WHATSAPP_NUMBER } from "@/lib/site-config";
import { currentPageService, leadParams, track } from "@/lib/track";

/**
 * One delegated click listener for the whole site, so CTAs don't each need
 * their own tracking code. It:
 *  - sends GA4 events for WhatsApp, email, phone, sign-up, sourcing and blog CTA clicks
 *  - remembers UTM parameters from the landing URL (first and last touch)
 *    and appends them to dashboard sign-up links, so sign-ups can be
 *    attributed to the campaign that brought the visitor.
 *
 * Every event carries page_path, service, cta_location and page_country.
 *
 * Optional markup hooks:
 *  - data-cta-scope="blog" on a container → clicks inside also send blog_cta_click
 *  - data-cta-location="hero" on a container → sent as cta_location
 *  - data-page-service="sourcing" on a page → service, when the link itself doesn't say
 */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const FIRST_TOUCH_KEY = "ganges_utm_first";
const LAST_TOUCH_KEY = "ganges_utm_last";
const DASHBOARD_HOST = "dashboard.ganges.world";

function readUtm(search: string): Record<string, string> | null {
    const q = new URLSearchParams(search);
    const out: Record<string, string> = {};
    for (const k of UTM_KEYS) {
        const v = q.get(k);
        if (v) out[k] = v.slice(0, 100);
    }
    return Object.keys(out).length ? out : null;
}

function storedUtm(): Record<string, string> | null {
    try {
        const raw = sessionStorage.getItem(LAST_TOUCH_KEY) ?? localStorage.getItem(FIRST_TOUCH_KEY);
        return raw ? (JSON.parse(raw) as Record<string, string>) : null;
    } catch {
        return null;
    }
}

function rememberUtm() {
    const utm = readUtm(window.location.search);
    if (!utm) return;
    try {
        sessionStorage.setItem(LAST_TOUCH_KEY, JSON.stringify(utm));
        if (!localStorage.getItem(FIRST_TOUCH_KEY)) localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(utm));
    } catch {
        // Storage can be blocked (private mode); tracking still works without it.
    }
}

/** Where on the page a link sits: an explicit label, else the section's id or heading. */
function ctaLocation(el: Element): string {
    const labelled = el.closest<HTMLElement>("[data-cta-location]")?.dataset.ctaLocation;
    if (labelled) return labelled;
    const section = el.closest("section");
    if (section?.id) return section.id;
    const heading = section?.querySelector("h1, h2, h3")?.textContent ?? "";
    const slug = heading.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 60);
    return slug || "page_body";
}

type Contact = "whatsapp" | "email" | "phone";

/** Which Ganges contact route a link opens. "Share this guide" links go to nobody in particular, so they don't count. */
function contactRoute(url: URL): Contact | null {
    if (url.protocol === "tel:") return "phone";
    if (url.protocol === "mailto:") return url.pathname.toLowerCase() === SUPPORT_EMAIL ? "email" : null;
    if (url.hostname === "wa.me") return url.pathname === `/${WHATSAPP_NUMBER}` ? "whatsapp" : null;
    // Gmail / Outlook compose links in the maintenance popup.
    if (url.searchParams.get("to")?.toLowerCase() === SUPPORT_EMAIL) return "email";
    return null;
}

export function ClickTracker() {
    useEffect(() => {
        rememberUtm();

        function onClick(e: MouseEvent) {
            const target = e.target as Element | null;
            const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
            if (!a) return;

            let url: URL;
            try {
                url = new URL(a.href, window.location.href);
            } catch {
                return;
            }

            const location = ctaLocation(a);
            const linkText = (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 100);
            const params = (service: LeadService) => ({ ...leadParams(service, location), link_text: linkText });

            const contact = contactRoute(url);
            const isSignUp = url.hostname === DASHBOARD_HOST;
            const isSourcingPage = url.origin === window.location.origin && url.pathname.startsWith("/sourcing");
            let service: LeadService = isSignUp ? "proxy" : isSourcingPage ? "sourcing" : currentPageService();

            if (contact === "whatsapp") {
                service = serviceFromMessage(url.searchParams.get("text") ?? "") ?? service;
                track(ANALYTICS_EVENTS.whatsApp, params(service));
            }
            // No link_text here: it is an email address or a phone number.
            if (contact === "email") track(ANALYTICS_EVENTS.email, leadParams(service, location));
            if (contact === "phone") track(ANALYTICS_EVENTS.phone, leadParams(service, location));

            if (isSignUp) {
                // While the maintenance popup blocks the dashboard, a click is not a sign-up.
                track(DASHBOARD_MAINTENANCE ? ANALYTICS_EVENTS.signUpBlocked : ANALYTICS_EVENTS.signUp, params(service));
                // Carry the campaign through to the dashboard sign-up.
                const utm = storedUtm();
                if (utm && !url.searchParams.has("utm_source")) {
                    for (const [k, v] of Object.entries(utm)) url.searchParams.set(k, v);
                    a.href = url.toString();
                }
            }

            if (isSourcingPage || (contact === "whatsapp" && (service === "sourcing" || service === "b2b"))) {
                track(ANALYTICS_EVENTS.sourceFromIndia, params(service));
            }
            if (a.closest('[data-cta-scope="blog"]')) track(ANALYTICS_EVENTS.blogCta, params(service));
        }

        document.addEventListener("click", onClick, { capture: true });
        return () => document.removeEventListener("click", onClick, { capture: true });
    }, []);

    return null;
}
