/**
 * Store landing pages published under /shop-india/[slug]. A store is listed
 * here only once its page has store-specific content (see stores.ts).
 * Kept dependency-free so the blog link checker can import it.
 */
export const SHOP_INDIA_SLUGS = ["amazon-india", "flipkart", "myntra", "nykaa", "meesho", "ajio"] as const;
export type ShopIndiaSlug = (typeof SHOP_INDIA_SLUGS)[number];
