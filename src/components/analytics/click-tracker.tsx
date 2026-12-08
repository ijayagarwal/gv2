"use client";

import { useEffect } from "react";
import { ANALYTICS_EVENTS } from "@/lib/analytics-config";

/**
 * One delegated click listener for the whole site, so CTAs don't each need
 * their own tracking code. It:
 *  - sends GA4 events for sign-up, WhatsApp, sourcing and blog CTA clicks
 *  - remembers UTM parameters from the landing URL (first and last touch)
 *    and appends them to dashboard sign-up links, so sign-ups can be
 *    attributed to the campaign that brought the visitor.
 *
 * Optional markup hooks:
 *  - data-cta-scope="blog" on a container → clicks inside also send blog_cta_click
 *  - data-cta-location="hero" on a container → sent as cta_location
 */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const FIRST_TOUCH_KEY = "ganges_utm_first";
const LAST_TOUCH_KEY = "ganges_utm_last";
const DASHBOARD_HOST = "dashboard.ganges.world";
const SOURCING_HINT = /sourc|custom|bulk|b2b|manufactur/i;

type Gtag = (command: "event", name: string, params: Record<string, unknown>) => void;

function send(name: string, params: Record<string, unknown>) {
    const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
    const payload = { ...params, transport_type: "beacon" };
    if (typeof w.gtag === "function") w.gtag("event", name, payload);
    else (w.dataLayer ??= []).push({ event: name, ...payload });
}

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

            const base = {
                link_url: url.origin + url.pathname,
                link_text: (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 100),
                page_path: window.location.pathname,
                cta_location: (a.closest("[data-cta-location]") as HTMLElement | null)?.dataset.ctaLocation ?? a.closest("section[id]")?.id ?? undefined,
            };

            const isWhatsApp = url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com");
            const isSignUp = url.hostname === DASHBOARD_HOST;
            const isSourcingPage = url.origin === window.location.origin && url.pathname.startsWith("/sourcing");
            const waText = isWhatsApp ? url.searchParams.get("text") ?? "" : "";

            if (isSignUp) {
                send(ANALYTICS_EVENTS.signUp, base);
                // Carry the campaign through to the dashboard sign-up.
                const utm = storedUtm();
                if (utm && !url.searchParams.has("utm_source")) {
                    for (const [k, v] of Object.entries(utm)) url.searchParams.set(k, v);
                    a.href = url.toString();
                }
            }
            if (isWhatsApp) send(ANALYTICS_EVENTS.whatsApp, { ...base, link_url: "https://wa.me", whatsapp_topic: SOURCING_HINT.test(waText) ? "sourcing" : "general" });
            if (isSourcingPage || (isWhatsApp && SOURCING_HINT.test(waText))) send(ANALYTICS_EVENTS.sourceFromIndia, base);
            if (a.closest('[data-cta-scope="blog"]')) send(ANALYTICS_EVENTS.blogCta, base);
        }

        document.addEventListener("click", onClick, { capture: true });
        return () => document.removeEventListener("click", onClick, { capture: true });
    }, []);

    return null;
}
