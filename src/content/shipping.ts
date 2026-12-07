/**
 * Package-forwarding knowledge: the shopping/shipping process, policy facts
 * and comparisons. Every statement comes from a page on the site or the
 * Refund & Cancellation Policy, and is owner-confirmed where noted.
 *
 * Deliberately omitted until the owner confirms one figure (the site gives
 * conflicting versions — see seo/AUDIT.md §7 and §12):
 *   - transit time (3–5 vs 3–6 days)
 *   - savings from consolidation (60–80%, 80%, 90%)
 *   - support hours (four different versions)
 *   - who pays destination duties and taxes (DDP vs DAP)
 */
import { FREE_STORAGE_DAYS } from "@/lib/site-config";

export const SHIPPING_CONTENT_REVIEWED = "2026-12-08";

/** The four steps, worded without the disputed numbers. Used by HowTo schema and llms.txt. */
export const SHIPPING_STEPS = [
    {
        name: "Sign up for a free Indian address",
        text: "Create a free Ganges account and instantly get your own virtual Indian shipping address with a unique locker number.",
    },
    {
        name: "Shop any Indian store",
        text: "Shop Amazon.in, Flipkart, Myntra or any Indian online store and use your Ganges address, including the locker number, at checkout.",
    },
    {
        name: "Ganges receives, stores and consolidates",
        text: `Ganges receives and inspects each parcel, stores it free for ${FREE_STORAGE_DAYS} days, and combines your parcels into one shipment, repacking to cut wasted space.`,
    },
    {
        name: "Ship worldwide",
        text: "Choose your carrier and Ganges ships the consolidated parcel from India to your door, with one tracking number.",
    },
] as const;

/** Policy facts stated in /refund and confirmed by the owner. */
export const SHIPPING_FACTS = {
    freeStorage: `Parcels are stored free for ${FREE_STORAGE_DAYS} days after they arrive at the Ganges warehouse in India. After that, storage is charged per box per day under Ganges' current fee schedule.`,
    pricingBasis:
        "International shipping is charged on the greater of the shipment's actual weight and its dimensional (volumetric) weight.",
    insurance:
        "Optional insurance is priced on the insured value: each INR 6,000 of insured value costs INR 120. Cover is subject to the carrier's air waybill terms and claims are paid on the declared value.",
    liabilityLimits:
        "Some goods — including televisions, computers, electronics, jewellery, figurines, furniture and lighting — have liability limits in case of loss or damage, regardless of declared value or insurance paid.",
    claims:
        "Claims for lost or damaged goods must be filed within the carrier's published time limit, with a completed claim form, photographs and supporting documents such as receipts. Each claim is reviewed individually and review takes at least eight weeks.",
    preArrivalDamage:
        "Ganges is not liable for loss or damage that happens before a parcel reaches its warehouse, or to goods prepackaged by the manufacturer.",
    prohibitedHandling:
        "Prohibited or restricted goods are not stored. They are rejected, forfeited (and sold, with proceeds donated to charity), destroyed, or handed to government officials.",
    addressRule:
        "Sellers must use your full Ganges address including your locker number. Packages with an incomplete, incorrect or old address incur a fee if they can be matched to you; otherwise they are returned to the sender or discarded.",
    exportNotice:
        "You are responsible for telling the seller that goods sent to the Ganges warehouse will be exported from India, and for following the seller's terms of sale.",
    photoUpdates: "On request, Ganges photographs each individual item so you can see it before it ships.",
} as const;

/** Qualitative comparison shown on /how-it-works (no disputed numbers). */
export const CONSOLIDATION_COMPARISON = {
    caption: "Shipping each Indian order separately vs consolidating with Ganges",
    columns: ["", "Each store ships abroad separately", "Consolidated with Ganges"],
    rows: [
        ["International shipments you pay for", "One per order", "One for all your orders"],
        ["Tracking numbers to follow", "One per order", "One"],
        ["Packaging", "Each store's original boxes", "Repacked to remove empty space"],
        ["Stores you can buy from", "Only stores that ship internationally", "Any store that delivers in India"],
        ["Time to finish shopping", "Each order ships on its own", `Up to ${FREE_STORAGE_DAYS} days of free storage while you shop`],
        ["See items before they leave India", "No", "Photo of each item on request"],
    ],
} as const;
