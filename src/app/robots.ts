import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

/**
 * AI search and assistant crawlers we explicitly welcome. A crawler that
 * matches a named group ignores the "*" group, so each group repeats the
 * same disallow list.
 */
const AI_CRAWLERS = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "CCBot",
];

// Only non-content endpoints. /maintenance is not blocked here: it carries a
// noindex tag, and crawlers must be able to fetch the page to see it.
const PRIVATE_PATHS = ["/api/"];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
            { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
