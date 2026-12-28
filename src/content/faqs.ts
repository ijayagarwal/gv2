/**
 * Frequently asked questions. Rendered on /faq (all groups), on the home,
 * how-it-works and sourcing pages (selected groups), in FAQPage JSON-LD and
 * in /llms-full.txt — so the wording is identical everywhere.
 *
 * Style: each answer opens with the direct answer and stands on its own
 * (AI engines often quote a single answer out of context). 35–60 words.
 * Only owner-confirmed or site-stated facts. Questions we cannot answer yet
 * are listed at the bottom as OPEN_QUESTIONS and are NOT published.
 */
import { COUNTRIES } from "@/lib/country-data";
import {
    FOUNDED_DISPLAY,
    FREE_STORAGE_DAYS,
    LEGAL_FORM,
    LEGAL_NAME,
    LOCATION,
    OFFICES_DISPLAY,
    SOURCING_FEE_FIRST_ORDER,
    SOURCING_FEE_REPEAT_ORDER,
    SUPPORT_EMAIL,
    SUPPORT_HOURS,
    WHATSAPP_DISPLAY,
} from "@/lib/site-config";

export const FAQ_LAST_REVIEWED = "2026-12-28";

export interface FaqItem {
    id: string;
    question: string;
    answer: string;
    link?: { href: string; label: string };
}

export interface FaqGroup {
    id: string;
    title: string;
    items: FaqItem[];
}

const featuredCountries = ["usa", "uk", "canada", "australia", "uae", "saudi-arabia", "germany", "singapore", "new-zealand"]
    .map((slug) => COUNTRIES.find((c) => c.slug === slug)?.name)
    .filter(Boolean)
    .join(", ");

export const FAQ_GROUPS: FaqGroup[] = [
    {
        id: "about-ganges",
        title: "About Ganges",
        items: [
            {
                id: "what-is-ganges",
                question: "What is Ganges?",
                answer: `Ganges is an India-to-world shopping and sourcing service based in ${OFFICES_DISPLAY}, India. You get a free virtual Indian address to shop Indian online stores; Ganges receives your parcels, stores them free for ${FREE_STORAGE_DAYS} days, consolidates them and ships them worldwide. Ganges also works as a sourcing agent for custom and bulk orders.`,
                link: { href: "/how-it-works", label: "See how it works" },
            },
            {
                id: "who-operates-ganges",
                question: "Who operates Ganges?",
                answer: `Ganges is operated by ${LEGAL_NAME}, a ${LEGAL_FORM} with its registered office on ${LOCATION.street}, ${LOCATION.city}, ${LOCATION.region}, ${LOCATION.country}. The business has operated as Ganges since ${FOUNDED_DISPLAY} and serves shoppers and businesses outside India through its website, customer dashboard and WhatsApp support.`,
                link: { href: "/about", label: "About Ganges" },
            },
            {
                id: "what-is-ganges-haat",
                question: "Is Ganges Haat part of Ganges?",
                answer: "Yes. Ganges Haat, at haatglobal.com, is the Ganges marketplace for verified Indian sellers and artisans. It lists handcrafted textiles, décor, jewellery and more with transparent pricing, and orders placed there are shipped internationally to your door.",
                link: { href: "https://haatglobal.com/", label: "Visit Ganges Haat" },
            },
            {
                id: "contact-ganges",
                question: "How do I contact Ganges?",
                answer: `The fastest way is WhatsApp on ${WHATSAPP_DISPLAY}, which is also the Ganges phone number. You can email ${SUPPORT_EMAIL} for support, shipping questions or sourcing requests. The team is available ${SUPPORT_HOURS}. The WhatsApp button on every page of the website opens a chat.`,
                link: { href: "/about#contact", label: "All contact details" },
            },
        ],
    },
    {
        id: "address-and-shopping",
        title: "Your Indian address and shopping",
        items: [
            {
                id: "get-indian-address",
                question: "How do I get a virtual Indian address?",
                answer: "Create a free account on the Ganges dashboard at dashboard.ganges.world. You instantly get your own Indian shipping address with a unique locker number. Use that address, including the locker number, as the delivery address when you check out on any Indian online store.",
                link: { href: "https://dashboard.ganges.world", label: "Get your free address" },
            },
            {
                id: "is-address-free",
                question: "Is the Ganges Indian address free?",
                answer: `Yes. Signing up and getting your virtual Indian address costs nothing. You pay for international shipping when you send parcels abroad, plus any optional services you choose, such as insurance. Storage is free for the first ${FREE_STORAGE_DAYS} days after a parcel arrives at the Ganges warehouse.`,
            },
            {
                id: "which-stores",
                question: "Which Indian stores can I shop from with Ganges?",
                answer: "Any Indian online store that delivers to an Indian address. That includes Amazon.in, Flipkart, Myntra, AJIO, Nykaa, Meesho, JioMart, FirstCry, Pepperfry, Purplle and Snapdeal, and quick-commerce apps such as Blinkit and Zepto. Ganges receives the order at your locker address and handles the international shipping.",
            },
            {
                id: "foreign-card",
                question: "What if an Indian store won't accept my international card?",
                // Personal Shopper confirmed by owner 2026-12-08; fee not published yet (TODO owner).
                answer: "Use the Ganges Personal Shopper service, available in your dashboard: tell the team what you want and they place the order for you, so you don't need an Indian payment method. You can also message Ganges on WhatsApp with product links to arrange a purchase.",
            },
            {
                id: "checkout-address",
                question: "What address details must I use at checkout?",
                answer: "Use your full Ganges address exactly as shown in your dashboard, including your unique locker number. Packages with an incomplete, incorrect or old address incur a fee if they can be matched to you; packages that can't be matched are returned to the sender or discarded.",
            },
        ],
    },
    {
        id: "storage-and-consolidation",
        title: "Storage and consolidation",
        items: [
            {
                id: "free-storage",
                question: "How long does Ganges store my parcels for free?",
                answer: `Ganges stores your parcels free for ${FREE_STORAGE_DAYS} days after they arrive at its warehouse in India. After ${FREE_STORAGE_DAYS} days, storage is charged per box per day under Ganges' current fee schedule, so ship once your last order arrives. Prohibited or restricted items are not stored.`,
            },
            {
                id: "what-is-consolidation",
                question: "What is parcel consolidation?",
                answer: "Parcel consolidation means combining packages from several Indian stores into one international shipment with one tracking number. Instead of paying for many separate international parcels, you pay for one box, and Ganges repacks items to remove empty space that would otherwise add to the shipping weight.",
                link: { href: "/glossary#parcel-consolidation", label: "Glossary: parcel consolidation" },
            },
            {
                id: "see-items",
                question: "Can I see my items before they are shipped?",
                answer: "Yes. Ganges inspects parcels when they arrive and, on request, photographs each individual item so you can check it before it leaves India. For sourcing orders, Ganges carries out photo and video quality checks on every order before dispatch.",
            },
            {
                id: "store-returns",
                question: "Can Ganges return an item to the Indian store for me?",
                answer: "Yes, if you ask before your parcel ships. Indian stores accept returns from Indian addresses, so while your order is still in the Ganges warehouse the team can send it back to the store for you. Once a parcel has left India, a return is usually impractical.",
            },
        ],
    },
    {
        id: "shipping-costs-customs",
        title: "Shipping, costs and customs",
        items: [
            {
                id: "how-priced",
                question: "How is international shipping from India priced?",
                answer: "Shipping is charged on the weight and size of your shipment, using whichever is greater: the actual weight or the dimensional (volumetric) weight. Consolidating parcels and repacking them to remove empty space usually lowers this chargeable weight. The calculator on the Ganges dashboard gives an estimate.",
                link: { href: "/glossary#volumetric-weight", label: "Glossary: volumetric weight" },
            },
            {
                id: "insurance",
                question: "Can I insure my shipment from India?",
                answer: "Yes. Insurance is priced on the value you insure: each INR 6,000 of insured value costs INR 120. Cover follows the carrier's terms and claims are paid on the declared value. Some goods, such as electronics, jewellery and furniture, have liability limits whatever insurance you buy.",
            },
            {
                id: "which-countries",
                question: "Which countries does Ganges ship to?",
                answer: `Ganges ships from India to most countries. It has dedicated pages for ${COUNTRIES.length} destinations, including ${featuredCountries}. A few countries are excluded or need a customs broker; the prohibited items page lists them. Message Ganges on WhatsApp to check your country.`,
                link: { href: "/how-it-works#destinations", label: "All destinations" },
            },
            {
                id: "prohibited",
                question: "What can't I ship from India with Ganges?",
                answer: "Ganges can't ship goods restricted by Indian export law or your country's import rules. That covers explosives and flammable goods, hazardous chemicals, controlled substances, currency, many animal and agricultural products, and some medicines, foods, cosmetics, electronics and jewellery. Check the full list before you buy.",
                link: { href: "/prohibited-items", label: "Prohibited items list" },
            },
            {
                id: "prohibited-handling",
                question: "What happens if I send a prohibited item to my Ganges address?",
                answer: "Prohibited or restricted goods are not stored or shipped. Under Ganges' policy they are rejected, forfeited and sold with the proceeds donated to charity, destroyed, or handed to government officials. Because many sellers don't accept returns, check the prohibited items list before you order.",
                link: { href: "/refund", label: "Refund & cancellation policy" },
            },
            {
                id: "lost-damaged",
                question: "What if my parcel is lost or damaged?",
                answer: "File a claim within the carrier's published time limit, with a completed claim form, photographs and supporting documents such as receipts. Ganges reviews each claim individually, which takes at least eight weeks. Ganges isn't liable for damage that happened before the parcel reached its warehouse.",
                link: { href: "/refund", label: "Refund & cancellation policy" },
            },
        ],
    },
    {
        id: "sourcing",
        title: "Sourcing agent service",
        items: [
            {
                id: "what-does-sourcing-agent-do",
                question: "What does a sourcing agent in India do?",
                answer: "A sourcing agent finds the right Indian manufacturer, artisan or wholesaler for a product, negotiates the price, manages production to your specification, checks quality and arranges export. With Ganges you send a photo, link or description on WhatsApp and get a quote, with samples where needed.",
                link: { href: "/sourcing", label: "Ganges sourcing service" },
            },
            {
                id: "minimum-order",
                question: "Is there a minimum order quantity for sourcing?",
                answer: "No minimum order applies for most categories: Ganges handles a single handmade piece as well as a full container. For custom or private-label production, the maker may set a minimum run, which is confirmed in your quote before you commit to anything.",
            },
            {
                id: "what-can-be-sourced",
                question: "What products can Ganges source from India?",
                answer: "Ganges sources textiles and apparel, jewellery and accessories, home décor and furniture, spices, food and ayurvedic products, industrial and auto parts, and bulk or private-label goods. If a product is made in India and isn't on that list, ask anyway — the answer is usually yes.",
                link: { href: "/sourcing", label: "Sourcing categories" },
            },
            {
                id: "sourcing-fee",
                question: "How much does the Ganges sourcing service cost?",
                answer: `The sourcing fee is ${SOURCING_FEE_FIRST_ORDER}% of the product cost on your first order and ${SOURCING_FEE_REPEAT_ORDER}% from your second order onwards. Quotes are free. International shipping, customs duties and taxes are billed separately.`,
                link: { href: "/sourcing#fees", label: "See the fees and an example" },
            },
            {
                id: "sourcing-quality",
                question: "How does Ganges check the quality of sourced products?",
                answer: "You approve a sample before a full production run, and every order gets photo and video quality checks before it leaves India. Ganges buys at local rupee prices, the same a local buyer pays, and shows you the supplier invoice so you can see what the goods cost.",
            },
            {
                id: "sourcing-start",
                question: "How do I start a sourcing request?",
                answer: `Send your requirement on WhatsApp to ${WHATSAPP_DISPLAY}: a photo, link, sketch or description, plus quantity, budget and target date if you have them. You don't need an account to start. Ganges shortlists makers and replies with a transparent quote.`,
            },
        ],
    },
];

export const ALL_FAQS: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);

export function faqGroup(id: string): FaqGroup {
    const group = FAQ_GROUPS.find((g) => g.id === id);
    if (!group) throw new Error(`Unknown FAQ group: ${id}`);
    return group;
}

export function faqItems(ids: string[]): FaqItem[] {
    return ids.map((id) => {
        const item = ALL_FAQS.find((f) => f.id === id);
        if (!item) throw new Error(`Unknown FAQ: ${id}`);
        return item;
    });
}

/**
 * Questions buyers ask that we can't answer accurately yet. Not published.
 * Each needs an owner decision (see seo/AUDIT.md §12).
 */
export const OPEN_QUESTIONS = [
    "How much can I save with consolidation? (percentages removed 2026-12-28; needs real orders)",
    "Who pays customs duties and import taxes — Ganges (DDP) or the recipient (DAP)?",
    "What are the storage fees after the free period?",
] as const;
