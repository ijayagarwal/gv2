/**
 * Sourcing-agent service content. Single source for /sourcing, the FAQ,
 * structured data and /llms-full.txt.
 */
import { PROXY_VS_SOURCING, type ComparisonTable } from "@/content/comparisons";
import type { FaqItem } from "@/content/faqs";
import { SOURCING_FEE_FIRST_ORDER as FIRST, SOURCING_FEE_REPEAT_ORDER as REPEAT } from "@/lib/site-config";

export interface SourcingStep {
    number: string;
    title: string;
    desc: string;
}

export interface TitledItem {
    title: string;
    desc: string;
}

/** Original steps, still used by /llms-full.txt. The /sourcing page uses SOURCING_STEPS below. */
export const SOURCING_PROCESS: SourcingStep[] = [
    {
        number: "01",
        title: "Share Your Requirement",
        desc: "Send us a photo, a link, a sketch or just a description on WhatsApp. Quantity, budget and target date help us move faster.",
    },
    {
        number: "02",
        title: "We Source & Quote",
        desc: "Our team shortlists verified makers across India, negotiates local pricing, and sends you a transparent quote with samples where needed.",
    },
    {
        number: "03",
        title: "We Craft & Inspect",
        desc: "Production runs to your specification — material, size, finish, branding and packaging. We inspect every batch and share photos before dispatch.",
    },
    {
        number: "04",
        title: "We Consolidate & Ship",
        desc: "Multiple suppliers become one consolidated shipment, with export paperwork handled and door-to-door delivery worldwide.",
    },
];

/** "How Sourcing Works" on /sourcing (and its HowTo structured data). */
export const SOURCING_STEPS: SourcingStep[] = [
    {
        number: "01",
        title: "Share Your Requirement",
        desc: "Send a photo, link, sketch or description on WhatsApp, with quantity and budget if you have them.",
    },
    {
        number: "02",
        title: "Get Your Quote",
        desc: "We find vendors, negotiate and send a quote showing product cost, our sourcing fee and estimated shipping separately.",
    },
    {
        number: "03",
        title: "Approve and Pay",
        desc: "Once you approve and pay, we place the order, follow production and check the goods.",
    },
    {
        number: "04",
        title: "Receive Your Order",
        desc: "We consolidate, handle the paperwork and deliver to your door.",
    },
];

/** "What We Do For You" cards at the top of /sourcing. */
export const SOURCING_SERVICES: TitledItem[] = [
    {
        title: "Find the Right Vendor",
        desc: "We search and compare makers and suppliers across India to match your product, quantity and budget.",
    },
    {
        title: "Negotiate the Price",
        desc: "We deal with vendors locally and in rupees to get you the best rate we can.",
    },
    {
        title: "Check the Quality",
        desc: "We arrange samples where needed and send you photos before dispatch.",
    },
    {
        title: "Deliver to You",
        desc: "We combine your goods, handle the export paperwork and ship to your door.",
    },
];

export const SOURCING_CATEGORIES: TitledItem[] = [
    { title: "Textiles & Apparel", desc: "Cotton, silk, khadi, block prints, ethnic wear, uniforms, private-label clothing." },
    { title: "Fashion Jewellery & Accessories", desc: "Imitation and beadwork pieces. We do not ship gold, silver or plated items." },
    { title: "Home & Decor", desc: "Carpets, brassware, marble inlay and small wooden decor. We do not ship furniture." },
    { title: "Spices, Food & Ayurveda", desc: "Spices, teas, herbal and ayurvedic products from certified suppliers." },
    { title: "Industrial & Auto Parts", desc: "Machinery spares, hardware, fittings and OEM components on drawing." },
    { title: "Bulk & Private Label", desc: "Wholesale consignments, custom packaging and your brand on the product." },
];

export const SOURCING_ASSURANCES: TitledItem[] = [
    { title: "Local Price, Not Export Price", desc: "We buy in rupees at the same price a local buyer pays, and show you the invoice." },
    { title: "Sample Before Scale", desc: "Approve a sample before we commit to a full production run." },
    { title: "Inspected Before Dispatch", desc: "Photo and video quality checks on every order, no exceptions." },
    { title: "One Consolidated Shipment", desc: "Many suppliers, one box, one tracking number." },
];

/* ---------- Sourcing fee (rates live in src/lib/site-config.ts) ---------- */

export const SOURCING_FEE_COVERS = [
    "Vendor search and comparison",
    "Price negotiation",
    "Sample coordination",
    "Order follow-up with the vendor",
    "Quality check before dispatch",
    "Export coordination",
] as const;

export const SOURCING_BILLED_SEPARATELY = [
    "Product cost",
    "International shipping",
    "Customs duties and taxes in your country",
    "Sample costs, if any",
] as const;

export const SOURCING_QUOTE_NOTE = "Your quote is free. You pay the fee only when you approve it and go ahead.";

/** Formats rupees with Indian digit grouping (₹1,00,000), the same on server and browser. */
export function formatInr(amount: number): string {
    const digits = Math.round(amount).toString();
    const lastThree = digits.slice(-3);
    const rest = digits.slice(0, -3);
    return `₹${rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},` : ""}${lastThree}`;
}

const EXAMPLE_PRODUCT_COST = 100_000;
const feeOn = (percent: number) => (EXAMPLE_PRODUCT_COST * percent) / 100;

/** Worked example, calculated from the two rates so it can never drift from them. */
export const SOURCING_FEE_EXAMPLE: ComparisonTable = {
    caption: `Worked example: the sourcing fee on ${formatInr(EXAMPLE_PRODUCT_COST)} of products`,
    columns: ["", "First order", "Second order onwards"],
    rows: [
        ["Product cost", formatInr(EXAMPLE_PRODUCT_COST), formatInr(EXAMPLE_PRODUCT_COST)],
        ["Sourcing fee", `${formatInr(feeOn(FIRST))} (${FIRST}%)`, `${formatInr(feeOn(REPEAT))} (${REPEAT}%)`],
        [
            "Total before shipping, duties and taxes",
            formatInr(EXAMPLE_PRODUCT_COST + feeOn(FIRST)),
            formatInr(EXAMPLE_PRODUCT_COST + feeOn(REPEAT)),
        ],
    ],
};

/** Proxy shopping vs sourcing table for /sourcing only: the shared table plus a Fee row. */
export const SOURCING_COMPARISON: ComparisonTable = {
    ...PROXY_VS_SOURCING,
    rows: [
        ...PROXY_VS_SOURCING.rows.filter(([label]) => label !== "How to start"),
        ["Fee", "Free Indian address; you pay shipping and any optional services", `${FIRST}% on first order, ${REPEAT}% from second`],
        ...PROXY_VS_SOURCING.rows.filter(([label]) => label === "How to start"),
    ],
};

/** Fee questions shown only in the /sourcing FAQ block (and its FAQPage structured data). */
export const SOURCING_FEE_FAQS: FaqItem[] = [
    {
        id: "sourcing-cost",
        question: "How much does the sourcing service cost?",
        answer: `The Ganges sourcing service costs ${FIRST}% of the product cost on your first order and ${REPEAT}% from your second order onwards. Shipping, duties and taxes are separate.`,
    },
    {
        id: "sourcing-fee-covers",
        question: "What do I get for the sourcing fee?",
        answer: "The Ganges team finds and compares vendors, negotiates the price, coordinates samples, checks your goods and arranges export.",
    },
    {
        id: "sourcing-quote-free",
        question: "Do I pay to get a sourcing quote?",
        answer: "No. Getting a quote is free. You pay only if you approve the quote and go ahead.",
    },
    {
        id: "sourcing-fee-shipping",
        question: "Is the sourcing fee charged on shipping?",
        answer: "No. The sourcing fee is calculated on the product cost only. International shipping, customs duties and taxes are billed separately.",
    },
    {
        id: "sourcing-repeat-rate",
        question: `When do I get the ${REPEAT}% sourcing rate?`,
        answer: `Automatically, from your second sourcing order. The ${REPEAT}% rate then applies to every sourcing order you place after that.`,
    },
];

/** Honest answer on /sourcing: when a buyer should not pay for an agent. */
export const SOURCING_NOT_NEEDED = {
    question: "When do you not need a sourcing agent?",
    answer: "You do not need a sourcing agent if the product is sold in an Indian online store, or if you already trust a supplier who exports to your country. An agent is worth the fee when goods are custom-made, come from several makers, or must be checked before they leave India.",
    points: [
        { title: "Sold online in India", desc: "Use a free Indian address and pay for shipping. There is no sourcing fee." },
        { title: "A supplier you already trust", desc: "Order directly and pay only for an inspection if you want one." },
        { title: "One cheap, standard item", desc: "International shipping may cost more than the item itself." },
    ],
} as const;
