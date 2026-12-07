import { MetadataRoute } from "next";
import { COUNTRIES } from "@/lib/country-data";
import { SITE_URL } from "@/lib/site-config";

const BASE_URL = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    const staticRoutes: MetadataRoute.Sitemap = ([

        { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
        { url: `${BASE_URL}/how-it-works`, changeFrequency: "monthly", priority: 0.9 },
        { url: `${BASE_URL}/sourcing`, changeFrequency: "monthly", priority: 0.9 },
        { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE_URL}/newsroom`, changeFrequency: "weekly", priority: 0.7 },
        { url: `${BASE_URL}/prohibited-items`, changeFrequency: "yearly", priority: 0.4 },
        { url: `${BASE_URL}/privacy`, changeFrequency: "yearly", priority: 0.3 },
        { url: `${BASE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
        { url: `${BASE_URL}/refund`, changeFrequency: "yearly", priority: 0.3 },
    ] as const).map((route) => ({ ...route, lastModified }));

    const countryRoutes: MetadataRoute.Sitemap = COUNTRIES.map((country) => ({
        url: `${BASE_URL}/${country.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    return [...staticRoutes, ...countryRoutes];
}
