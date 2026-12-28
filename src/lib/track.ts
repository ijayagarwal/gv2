import { pageCountry, serviceFromPath, type LeadService } from "@/lib/leads";

type Gtag = (command: "event", name: string, params: Record<string, unknown>) => void;

/**
 * Sends one GA4 event. Never pass anything a visitor typed (name, email,
 * product, message): analytics must not receive personal data.
 */
export function track(name: string, params: Record<string, unknown>) {
    const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
    const payload = { ...params, transport_type: "beacon" };
    if (typeof w.gtag === "function") w.gtag("event", name, payload);
    else (w.dataLayer ??= []).push({ event: name, ...payload });
}

/** Service of the current page: what the page declares, else what its address implies. */
export function currentPageService(): LeadService {
    const declared = document.querySelector<HTMLElement>("[data-page-service]")?.dataset.pageService;
    return (declared as LeadService | undefined) ?? serviceFromPath(window.location.pathname);
}

/** The details every lead event carries. */
export function leadParams(service: LeadService, ctaLocation: string) {
    return {
        page_path: window.location.pathname,
        service,
        cta_location: ctaLocation,
        page_country: pageCountry(window.location.pathname) ?? "none",
    };
}
