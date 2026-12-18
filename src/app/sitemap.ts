import { MetadataRoute } from "next";
import { COUNTRIES } from "@/lib/country-data";
import { SITE_URL } from "@/lib/site-config";
import { COUNTRY_PAGES_LAST_MODIFIED, STATIC_ROUTES } from "@/lib/routes";
import { BLOG_CATEGORIES } from "@/content/blog/categories";
import { SHOP_INDIA_LAST_MODIFIED, SHOP_INDIA_STORES } from "@/content/shop-india/stores";
import { blogLastModified, getAllPosts, postsInCategory } from "@/lib/blog";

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

    const posts = getAllPosts();
    const blogRoutes: MetadataRoute.Sitemap = [
        { url: url("/blog"), lastModified: blogLastModified(), changeFrequency: "weekly", priority: 0.8 },
        ...BLOG_CATEGORIES.filter((c) => postsInCategory(c.slug).length > 0).map((c) => ({
            url: url(`/blog/category/${c.slug}`),
            lastModified: postsInCategory(c.slug).reduce((m, p) => (p.updated > m ? p.updated : m), "2026-12-08"),
            changeFrequency: "weekly" as const,
            priority: 0.5,
        })),
        ...posts.map((p) => ({
            url: url(`/blog/${p.slug}`),
            lastModified: p.updated,
            changeFrequency: "monthly" as const,
            priority: p.pillar ? 0.8 : 0.6,
        })),
    ];

    const storeRoutes: MetadataRoute.Sitemap = [
        { url: url("/shop-india"), lastModified: SHOP_INDIA_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
        ...SHOP_INDIA_STORES.map((s) => ({
            url: url(`/shop-india/${s.slug}`),
            lastModified: s.updated,
            changeFrequency: "monthly" as const,
            priority: 0.7,
        })),
    ];

    return [...staticRoutes, ...countryRoutes, ...storeRoutes, ...blogRoutes];
}
