import type { MetadataRoute } from "next";

/**
 * Every indexable page and the date its content last changed in a way that
 * matters to readers. Update `lastModified` when you edit a page's content —
 * the sitemap uses it, and search engines ignore dates that change on every
 * deploy.
 */
export interface SiteRoute {
    path: string;
    lastModified: string; // YYYY-MM-DD
    changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
    priority: number;
}

export const STATIC_ROUTES: SiteRoute[] = [
    { path: "/", lastModified: "2026-12-08", changeFrequency: "weekly", priority: 1 },
    { path: "/how-it-works", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.9 },
    { path: "/sourcing", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.9 },
    { path: "/about", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.8 },
    { path: "/faq", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.8 },
    { path: "/glossary", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.6 },
    { path: "/newsroom", lastModified: "2026-12-07", changeFrequency: "weekly", priority: 0.5 },
    { path: "/prohibited-items", lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy", lastModified: "2026-12-07", changeFrequency: "yearly", priority: 0.2 },
    { path: "/terms", lastModified: "2026-12-07", changeFrequency: "yearly", priority: 0.2 },
    { path: "/refund", lastModified: "2026-12-07", changeFrequency: "yearly", priority: 0.3 },
];

/** Last content change shared by the country landing pages (one template). */
export const COUNTRY_PAGES_LAST_MODIFIED = "2026-12-07";
