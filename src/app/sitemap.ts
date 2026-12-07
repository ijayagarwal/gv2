import { MetadataRoute } from "next";
import { COUNTRIES } from "@/lib/country-data";
import { SITE_URL } from "@/lib/site-config";
import { COUNTRY_PAGES_LAST_MODIFIED, STATIC_ROUTES } from "@/lib/routes";

const url = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
        url: url(r.path),
        lastModified: r.lastModified,
        changeFrequency: r.changeFrequency,
        priority: r.priority,
    }));

    const countryRoutes: MetadataRoute.Sitemap = COUNTRIES.map((country) => ({
        url: url(`/${country.slug}`),
        lastModified: COUNTRY_PAGES_LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    return [...staticRoutes, ...countryRoutes];
}
