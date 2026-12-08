/** Blog categories. Each has an indexable hub at /blog/category/[slug]. */
export interface BlogCategory {
    slug: string;
    name: string;
    /** Shown on the category hub and used as its meta description (≤160 chars). */
    description: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
    {
        slug: "shipping-from-india",
        name: "Shipping from India",
        description:
            "How international shipping from India works: pricing, volumetric weight, consolidation, customs duties and what you can and can't send.",
    },
    {
        slug: "country-guides",
        name: "Country guides",
        description:
            "Country-by-country guides to receiving parcels from India: import duty and tax thresholds, food and biosecurity rules, and practical tips.",
    },
    {
        slug: "shopping-indian-stores",
        name: "Shopping Indian stores",
        description:
            "How to shop Indian online stores from abroad: proxy shopping, Indian addresses, ethnic wear, wedding shopping and choosing a forwarder.",
    },
    {
        slug: "gifting-and-festivals",
        name: "Gifting & festivals",
        description:
            "Sending Diwali, Rakhi and wedding gifts from India to family abroad: what to buy, when to order, and how to get it there on time.",
    },
    {
        slug: "sourcing-and-b2b",
        name: "Sourcing & B2B",
        description:
            "Sourcing products from India: finding reliable manufacturers, MOQs, private label, quality inspection, safe payments and avoiding scams.",
    },
];

export function blogCategory(slug: string): BlogCategory {
    const c = BLOG_CATEGORIES.find((x) => x.slug === slug);
    if (!c) throw new Error(`Unknown blog category: ${slug}`);
    return c;
}
