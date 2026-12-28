/**
 * Builds /llms.txt (a short, linked index for AI assistants — see
 * https://llmstxt.org) and /llms-full.txt (the full fact sheet in one file).
 *
 * Both are generated from the same content modules the pages render, at build
 * time, so they can never drift from the site. To change what they say, edit
 * the content in src/content/* or src/lib/site-config.ts — not this file.
 */
import { CONSOLIDATION_COMPARISON, PROXY_VS_SOURCING, type ComparisonTable } from "@/content/comparisons";
import { ALL_FAQS, FAQ_GROUPS, FAQ_LAST_REVIEWED } from "@/content/faqs";
import { GLOSSARY, GLOSSARY_LAST_REVIEWED } from "@/content/glossary";
import { MARKETPLACES } from "@/content/marketplaces";
import { BROKER_REQUIRED_COUNTRIES, NO_SHIPPING_COUNTRIES, PROHIBITED_CATEGORIES } from "@/content/prohibited-items";
import { SHIPPING_CONTENT_REVIEWED, SHIPPING_FACTS, SHIPPING_STEPS } from "@/content/shipping";
import { SOURCING_ASSURANCES, SOURCING_CATEGORIES, SOURCING_PROCESS } from "@/content/sourcing";
import { COUNTRIES, countryInSentence } from "@/lib/country-data";
import { CORE_SERVICES } from "@/lib/schema";
import { getAllPosts } from "@/lib/blog";
import { SHOP_INDIA_STORES } from "@/content/shop-india/stores";
import {
    BRAND_DESCRIPTION,
    DASHBOARD_URL,
    DELIVERY_TIME,
    FOUNDED_DISPLAY,
    FREE_STORAGE_DAYS,
    HAAT_URL,
    LEGAL_FORM,
    LEGAL_NAME,
    LOCATION,
    OFFICES_DISPLAY,
    SITE_NAME,
    SITE_URL,
    SOCIAL_PROFILES,
    SOURCING_FEE_FIRST_ORDER,
    SOURCING_FEE_REPEAT_ORDER,
    SUPPORT_EMAIL,
    SUPPORT_HOURS,
    WHATSAPP_DISPLAY,
    WHATSAPP_URL,
} from "@/lib/site-config";

const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`);

/** Most recent review date across the content modules. */
export const LLMS_LAST_UPDATED = [FAQ_LAST_REVIEWED, GLOSSARY_LAST_REVIEWED, SHIPPING_CONTENT_REVIEWED].sort().at(-1)!;

const ADDRESS = `${LOCATION.street}, ${LOCATION.city}, ${LOCATION.region}, ${LOCATION.country}`;

const KEY_FACTS = [
    `Operated by ${LEGAL_NAME}, a ${LEGAL_FORM} registered in ${LOCATION.city}, ${LOCATION.region}, ${LOCATION.country}. Office: ${ADDRESS}.`,
    `Offices in ${OFFICES_DISPLAY}, India.`,
    `Operating since ${FOUNDED_DISPLAY}.`,
    "Every member gets a free virtual Indian shipping address with a unique locker number.",
    `Parcels are stored free for ${FREE_STORAGE_DAYS} days in the Ganges warehouse in India.`,
    "Parcels from several Indian stores can be consolidated into one international shipment with one tracking number.",
    "International shipping is charged on the greater of actual weight and volumetric (dimensional) weight.",
    "Optional insurance: INR 120 for each INR 6,000 of insured value.",
    "The sourcing agent service has no minimum order for most product categories.",
    `Sourcing fee: ${SOURCING_FEE_FIRST_ORDER}% of the product cost on the first order and ${SOURCING_FEE_REPEAT_ORDER}% from the second order. Quotes are free. Shipping, duties and taxes are separate. The fee does not apply to proxy shopping.`,
    `Delivery takes ${DELIVERY_TIME} after dispatch.`,
    `Support hours: ${SUPPORT_HOURS}.`,
    `Sister marketplace: Ganges Haat (${HAAT_URL}), for Indian products sold directly.`,
];

const CORE_PAGES: [string, string, string][] = [
    ["How it works", "/how-it-works", "Free Indian address, shopping, storage, consolidation and international shipping, step by step."],
    ["Sourcing agent in India", "/sourcing", "Custom, bulk and B2B sourcing from Indian makers, with inspection and export."],
    ["FAQ", "/faq", "Answers about the address, storage, consolidation, shipping costs, customs and sourcing."],
    ["Glossary", "/glossary", "Definitions of shipping, customs and sourcing terms (volumetric weight, consolidation, HS code and more)."],
    ["About Ganges", "/about", "Who runs Ganges, company facts and contact details."],
];

const POLICY_PAGES: [string, string, string][] = [
    ["Prohibited items", "/prohibited-items", "Goods Ganges cannot ship, and countries it cannot ship to."],
    ["Refund and cancellation policy", "/refund", "Storage, insurance, claims and refunds."],
    ["Terms of service", "/terms", "Terms of use."],
    ["Privacy policy", "/privacy", "How personal data is handled."],
];

const link = ([label, path, note]: [string, string, string]) => `- [${label}](${abs(path)}): ${note}`;

const contactLines = () => [
    `- WhatsApp: ${WHATSAPP_DISPLAY} (${WHATSAPP_URL})`,
    `- Email: ${SUPPORT_EMAIL}`,
    `- Office: ${ADDRESS}`,
    `- Instagram: ${SOCIAL_PROFILES.instagram}`,
    `- LinkedIn: ${SOCIAL_PROFILES.linkedin}`,
    `- X: ${SOCIAL_PROFILES.x}`,
    `- Facebook: ${SOCIAL_PROFILES.facebook}`,
];

export function buildLlmsTxt(): string {
    return [
        `# ${SITE_NAME}`,
        "",
        `> ${BRAND_DESCRIPTION}`,
        "",
        ...KEY_FACTS.map((f) => `- ${f}`),
        "",
        "## Core pages",
        "",
        link(["Home", "/", "Overview of shopping from India, shipping worldwide and sourcing."]),
        ...CORE_PAGES.map(link),
        "",
        "## Ship from India to",
        "",
        ...COUNTRIES.map((c) => `- [${c.name}](${abs(`/${c.slug}`)}): Shopping Indian stores and shipping to ${countryInSentence(c)}.`),
        "",
        "## Shop Indian stores from abroad",
        "",
        ...SHOP_INDIA_STORES.map((st) => `- [${st.name}](${abs(`/shop-india/${st.slug}`)}): How to buy from ${st.domain} and ship it internationally.`),
        "",
        "## Guides",
        "",
        ...getAllPosts().map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)}): ${p.description}`),
        "",
        "## Policies",
        "",
        ...POLICY_PAGES.map(link),
        "",
        "## Related",
        "",
        `- [Ganges Haat](${HAAT_URL}): Marketplace for Indian products, from the Ganges team.`,
        `- [Ganges dashboard](${DASHBOARD_URL}): Member sign-up and sign-in; your Indian address and parcels.`,
        "",
        "## Contact",
        "",
        ...contactLines(),
        "",
        "## Optional",
        "",
        `- [Full fact sheet](${abs("/llms-full.txt")}): Every service detail, policy, FAQ answer and glossary definition in one plain-text file.`,
        "",
    ].join("\n");
}

function table({ caption, columns, rows }: ComparisonTable): string[] {
    const head = columns.map((c) => c || " ");
    return [
        `${caption}:`,
        "",
        `| ${head.join(" | ")} |`,
        `| ${head.map(() => "---").join(" | ")} |`,
        ...rows.map((r) => `| ${r.join(" | ")} |`),
    ];
}

export function buildLlmsFullTxt(): string {
    return [
        `# ${SITE_NAME}: full fact sheet`,
        "",
        `> ${BRAND_DESCRIPTION}`,
        "",
        `Source: ${SITE_URL}. Last updated: ${LLMS_LAST_UPDATED}. Short index: ${abs("/llms.txt")}.`,
        "",
        "## Company facts",
        "",
        `- Brand: ${SITE_NAME}`,
        ...KEY_FACTS.map((f) => `- ${f}`),
        "",
        "## Services",
        "",
        ...CORE_SERVICES.flatMap((s) => [`### ${s.name}`, "", s.description, `More: ${abs(s.path)}`, ""]),
        "## How shopping from India with Ganges works",
        "",
        ...SHIPPING_STEPS.map((s, i) => `${i + 1}. ${s.name}: ${s.text}`),
        "",
        ...table(CONSOLIDATION_COMPARISON),
        "",
        "## Storage, pricing, insurance and claims",
        "",
        ...Object.values(SHIPPING_FACTS).map((f) => `- ${f}`),
        `- Full policy: ${abs("/refund")}`,
        "",
        "## Sourcing agent service",
        "",
        ...SOURCING_PROCESS.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`),
        "",
        "Categories sourced:",
        "",
        ...SOURCING_CATEGORIES.map((c) => `- ${c.title}: ${c.desc}`),
        "",
        "Assurances:",
        "",
        ...SOURCING_ASSURANCES.map((a) => `- ${a.title}: ${a.desc}`),
        "",
        ...table(PROXY_VS_SOURCING),
        "",
        "## Indian stores customers shop with Ganges",
        "",
        `${MARKETPLACES.map((m) => m.name).join(", ")}, and any other Indian online store that delivers to an Indian address.`,
        "",
        "## Destinations",
        "",
        `Country guides: ${COUNTRIES.map((c) => `${c.name} (${abs(`/${c.slug}`)})`).join("; ")}.`,
        "",
        `Ganges does not ship to: ${NO_SHIPPING_COUNTRIES.join(", ")}.`,
        "",
        `Shipments to these destinations need a customs broker: ${BROKER_REQUIRED_COUNTRIES.join(", ")}.`,
        "",
        "## Prohibited and restricted items",
        "",
        ...PROHIBITED_CATEGORIES.flatMap((c) => [`### ${c.title}`, "", ...c.items.map((i) => `- ${i}`), ""]),
        `Full list: ${abs("/prohibited-items")}`,
        "",
        "## Frequently asked questions",
        "",
        ...FAQ_GROUPS.flatMap((g) => [
            `### ${g.title}`,
            "",
            ...g.items.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}${f.link ? ` (${abs(f.link.href)})` : ""}`, ""]),
        ]),
        "## Glossary",
        "",
        ...GLOSSARY.map((t) => `- ${t.term}${t.aka?.length ? ` (also: ${t.aka.join(", ")})` : ""}: ${t.definition}`),
        "",
        "## Guides (blog)",
        "",
        ...getAllPosts().map((p) => `- ${p.title} (${abs(`/blog/${p.slug}`)}, updated ${p.updated}): ${p.description}`),
        "",
        "## Contact",
        "",
        ...contactLines(),
        "",
        `${ALL_FAQS.length} FAQ answers and ${GLOSSARY.length} glossary terms. Generated from the content of ${SITE_URL} at build time.`,
        "",
    ].join("\n");
}
