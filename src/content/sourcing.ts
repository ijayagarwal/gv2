/**
 * Sourcing-agent service content. Single source for /sourcing, the FAQ,
 * structured data and /llms-full.txt.
 */
export interface SourcingStep {
    number: string;
    title: string;
    desc: string;
}

export interface TitledItem {
    title: string;
    desc: string;
}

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

export const SOURCING_CATEGORIES: TitledItem[] = [
    { title: "Textiles & Apparel", desc: "Cotton, silk, khadi, block prints, ethnic wear, uniforms, private-label clothing." },
    { title: "Jewellery & Accessories", desc: "Silver, kundan, imitation, beadwork and made-to-order bridal sets." },
    { title: "Home, Decor & Furniture", desc: "Carpets, brassware, marble inlay, solid-wood and wrought-iron furniture." },
    { title: "Spices, Food & Ayurveda", desc: "Spices, teas, herbal and ayurvedic products from certified suppliers." },
    { title: "Industrial & Auto Parts", desc: "Machinery spares, hardware, fittings and OEM components on drawing." },
    { title: "Bulk & Private Label", desc: "Wholesale consignments, custom packaging and your brand on the product." },
];

export const SOURCING_ASSURANCES: TitledItem[] = [
    { title: "Local Price, Not Export Price", desc: "We buy in rupees at the same price a local buyer pays, and show you the invoice." },
    { title: "Sample Before Scale", desc: "Approve a sample before we commit to a full production run." },
    { title: "Inspected Before Dispatch", desc: "Photo and video quality checks on every order, no exceptions." },
    { title: "One Consolidated Shipment", desc: "Many suppliers, one box, one tracking number, up to 80% off shipping." },
];
