/**
 * Glossary of cross-border shopping, shipping and sourcing terms.
 * Rendered on /glossary (with DefinedTermSet JSON-LD) and in /llms-full.txt.
 *
 * Definitions are general industry meanings. Where a term describes
 * something Ganges does, the Ganges-specific sentence uses only
 * site-stated or owner-confirmed facts.
 */
import { FREE_STORAGE_DAYS } from "@/lib/site-config";

export const GLOSSARY_LAST_REVIEWED = "2026-12-08";

export interface GlossaryTerm {
    /** Anchor id on /glossary, e.g. /glossary#volumetric-weight */
    slug: string;
    term: string;
    /** Other names for the same thing. */
    aka?: string[];
    definition: string;
    related?: string[];
    link?: { href: string; label: string };
}

const TERMS: GlossaryTerm[] = [
    {
        slug: "virtual-indian-address",
        term: "Virtual Indian address",
        aka: ["Indian shipping address", "India mailbox"],
        definition:
            "A real delivery address in India, provided by a package forwarder, that people living abroad use to receive orders from Indian online stores. The forwarder receives each parcel and ships it on internationally. Ganges gives every member a free virtual Indian address with a unique locker number.",
        related: ["locker-number", "package-forwarding"],
        link: { href: "/how-it-works", label: "How the Ganges address works" },
    },
    {
        slug: "locker-number",
        term: "Locker number",
        aka: ["Suite number", "Customer ID"],
        definition:
            "The unique code added to a forwarder's warehouse address so that incoming parcels can be matched to the right customer. At Ganges, packages that arrive without the correct locker number may incur a fee, or be returned to the sender if they can't be matched.",
        related: ["virtual-indian-address"],
    },
    {
        slug: "package-forwarding",
        term: "Package forwarding",
        aka: ["Parcel forwarding", "Mail forwarding"],
        definition:
            "A service that receives parcels at an address in one country and ships them to the customer in another. It lets shoppers buy from stores that only deliver domestically. Package forwarders usually also offer storage, consolidation and repacking.",
        related: ["virtual-indian-address", "parcel-consolidation", "freight-forwarder"],
    },
    {
        slug: "parcel-consolidation",
        term: "Parcel consolidation",
        aka: ["Package consolidation", "Shipment consolidation"],
        definition:
            "Combining several parcels, often from different stores, into one international shipment with one tracking number. Paying for one larger box is generally cheaper than paying for many small international parcels, and repacking removes empty space that adds to the chargeable weight.",
        related: ["repacking", "chargeable-weight"],
        link: { href: "/how-it-works", label: "Consolidation at Ganges" },
    },
    {
        slug: "repacking",
        term: "Repacking",
        aka: ["Repackaging"],
        definition:
            "Removing items from their original retail boxes and packing them into a smaller, sturdier box before international shipping. Because couriers charge on volumetric weight as well as actual weight, repacking can noticeably lower the shipping cost of bulky but light items.",
        related: ["volumetric-weight", "parcel-consolidation"],
    },
    {
        slug: "free-storage-period",
        term: "Free storage period",
        definition: `The number of days a forwarder keeps parcels at its warehouse without charge while you finish shopping. At Ganges it is ${FREE_STORAGE_DAYS} days from arrival; after that, storage is charged per box per day.`,
        related: ["parcel-consolidation"],
    },
    {
        slug: "proxy-shopping",
        term: "Proxy shopping",
        aka: ["Shopping service", "Buy-for-me service"],
        definition:
            "Buying from a store in another country through an intermediary who places the order, pays, receives the goods and ships them to you. It solves problems such as stores that don't accept foreign cards or don't ship abroad.",
        related: ["personal-shopper", "package-forwarding"],
    },
    {
        slug: "personal-shopper",
        term: "Personal shopper",
        aka: ["Assisted purchase"],
        definition:
            "A proxy-shopping service where the forwarder's team buys items on your behalf from links or descriptions you send. It is useful when a store needs an Indian payment method or phone number. Ganges offers a Personal Shopper option in its dashboard.",
        related: ["proxy-shopping"],
    },
    {
        slug: "sourcing-agent",
        term: "Sourcing agent",
        aka: ["Procurement agent"],
        definition:
            "A local representative who finds suppliers for a buyer abroad, negotiates prices, manages samples and production, checks quality and arranges export. A good sourcing agent saves buyers from dealing with unknown suppliers remotely.",
        related: ["buying-agent", "moq", "pre-shipment-inspection", "private-label"],
        link: { href: "/sourcing", label: "Ganges sourcing agent service" },
    },
    {
        slug: "buying-agent",
        term: "Buying agent",
        definition:
            "An agent who acts for the buyer rather than the seller, purchasing goods in the source country on the buyer's instructions. The term overlaps heavily with sourcing agent; buying agents typically focus on placing and managing orders with suppliers the buyer has chosen.",
        related: ["sourcing-agent"],
    },
    {
        slug: "moq",
        term: "MOQ (minimum order quantity)",
        definition:
            "The smallest order a supplier will accept for a product, often set by production costs such as setting up a loom or printing a custom label. Artisans and wholesalers in India often have low or no MOQs; factories making custom products usually set higher ones.",
        related: ["private-label", "sourcing-agent"],
    },
    {
        slug: "private-label",
        term: "Private label",
        aka: ["White label"],
        definition:
            "A product made by one company and sold under another company's brand. Buyers commonly have Indian manufacturers make private-label clothing, cosmetics, home goods and food products with the buyer's own branding and packaging.",
        related: ["moq", "sourcing-agent"],
    },
    {
        slug: "pre-shipment-inspection",
        term: "Pre-shipment inspection",
        aka: ["Quality inspection", "PSI"],
        definition:
            "Checking goods for quantity, specification and quality before they leave the factory or country, usually with photos, videos or a physical inspection report. Problems are far cheaper to fix before export than after delivery.",
        related: ["sourcing-agent"],
    },
    {
        slug: "freight-forwarder",
        term: "Freight forwarder",
        definition:
            "A company that organises the transport of goods, usually commercial cargo, across borders by air, sea or road, booking space with carriers and handling export and import documents. Package forwarders do a similar job for individual parcels.",
        related: ["package-forwarding", "air-waybill"],
    },
    {
        slug: "actual-weight",
        term: "Actual weight",
        aka: ["Gross weight", "Dead weight"],
        definition: "The physical weight of a packed shipment, including the box and packaging, measured on a scale.",
        related: ["volumetric-weight", "chargeable-weight"],
    },
    {
        slug: "volumetric-weight",
        term: "Volumetric weight",
        aka: ["Dimensional weight", "DIM weight"],
        definition:
            "A weight calculated from a parcel's size, so carriers can charge fairly for light but bulky boxes. It is length × width × height in centimetres divided by a carrier-set divisor; 5,000 is common for international express. Ganges charges on whichever is greater, actual or volumetric weight.",
        related: ["actual-weight", "chargeable-weight", "repacking"],
    },
    {
        slug: "chargeable-weight",
        term: "Chargeable weight",
        definition:
            "The weight a shipping price is based on: the greater of the actual weight and the volumetric weight. Repacking and consolidation lower costs by reducing the volume, and so the chargeable weight, of a shipment.",
        related: ["actual-weight", "volumetric-weight"],
    },
    {
        slug: "declared-value",
        term: "Declared value",
        definition:
            "The value of a shipment's contents stated on its customs documents. Customs authorities use it to calculate duties and taxes, and insurers and carriers use it to settle claims, so it should match what you actually paid.",
        related: ["customs-duty", "shipping-insurance", "commercial-invoice"],
    },
    {
        slug: "shipping-insurance",
        term: "Shipping insurance",
        definition:
            "Optional cover that pays out if a shipment is lost or damaged in transit, up to the insured value and subject to the carrier's terms. At Ganges, each INR 6,000 of insured value costs INR 120.",
        related: ["declared-value"],
    },
    {
        slug: "hs-code",
        term: "HS code",
        aka: ["Harmonized System code", "Tariff code"],
        definition:
            "A standard product classification number maintained by the World Customs Organization and used by customs authorities worldwide. The first six digits are international; countries add more digits — India uses eight-digit ITC(HS) codes. The code determines which duty rate applies.",
        related: ["customs-duty", "commercial-invoice"],
    },
    {
        slug: "customs-duty",
        term: "Customs duty",
        aka: ["Import duty", "Tariff"],
        definition:
            "A tax charged by the destination country on imported goods, usually a percentage of their value that depends on the product's HS code and country of origin. It is separate from import VAT or GST, which many countries charge as well.",
        related: ["hs-code", "import-vat", "de-minimis", "ddp", "dap"],
    },
    {
        slug: "import-vat",
        term: "Import VAT / GST",
        aka: ["Import sales tax"],
        definition:
            "The consumption tax (VAT, GST or sales tax) that many countries charge on imported goods, on top of any customs duty, usually calculated on the value of the goods plus shipping and duty.",
        related: ["customs-duty", "de-minimis"],
    },
    {
        slug: "de-minimis",
        term: "De minimis threshold",
        definition:
            "The value below which a country does not charge customs duty, and sometimes import tax, on a shipment. Thresholds differ widely between countries and change often, so check your country's current rule before you ship.",
        related: ["customs-duty", "import-vat"],
    },
    {
        slug: "incoterms",
        term: "Incoterms",
        definition:
            "Standard trade terms published by the International Chamber of Commerce that define who pays for and bears the risk of each stage of an international shipment, including who pays import duties. The current edition is Incoterms 2020; DDP and DAP are two of the rules.",
        related: ["ddp", "dap"],
    },
    {
        slug: "ddp",
        term: "DDP (Delivered Duty Paid)",
        definition:
            "An Incoterms rule under which the seller or shipper pays all costs to deliver the goods, including import duties and taxes, so the recipient pays nothing on arrival.",
        related: ["dap", "incoterms", "customs-duty"],
    },
    {
        slug: "dap",
        term: "DAP (Delivered at Place)",
        aka: ["DDU (Delivered Duty Unpaid), its pre-2010 name"],
        definition:
            "An Incoterms rule under which the seller pays to deliver the goods to the destination, but the buyer clears them through import customs and pays any duties and taxes, often to the courier before delivery.",
        related: ["ddp", "incoterms", "customs-duty"],
    },
    {
        slug: "commercial-invoice",
        term: "Commercial invoice",
        definition:
            "The main customs document for an international shipment, listing the sender, recipient, a description of each item, its quantity, value, HS code and country of origin. Customs authorities use it to assess duties and taxes.",
        related: ["declared-value", "hs-code"],
    },
    {
        slug: "air-waybill",
        term: "Air waybill (AWB)",
        definition:
            "The transport document issued by an air carrier or its agent for a shipment. It acts as a receipt and a contract of carriage and carries the tracking number used to follow the shipment.",
        related: ["freight-forwarder"],
    },
    {
        slug: "iec",
        term: "IEC (Importer-Exporter Code)",
        definition:
            "A 10-digit code issued by India's Directorate General of Foreign Trade (DGFT) that businesses need to import or export goods commercially. Individuals importing or exporting goods for personal use don't need one.",
        related: ["commercial-invoice"],
    },
    {
        slug: "prohibited-items",
        term: "Prohibited and restricted items",
        definition:
            "Prohibited items cannot be shipped at all; restricted items can be shipped only with permits, limits or special handling. Rules come from the origin country, the destination country and the carrier. Ganges publishes its list of goods it cannot ship from India.",
        link: { href: "/prohibited-items", label: "Ganges prohibited items list" },
    },
    {
        slug: "quick-commerce",
        term: "Quick commerce",
        aka: ["Q-commerce"],
        definition:
            "Online grocery and essentials delivery promising arrival within minutes, offered in Indian cities by apps such as Blinkit and Zepto. Shoppers abroad can order from these apps to a forwarder's Indian address when that address is inside the app's delivery area.",
        related: ["virtual-indian-address"],
    },
];

export const GLOSSARY: GlossaryTerm[] = [...TERMS].sort((a, b) => a.term.localeCompare(b.term));

export function glossaryTerm(slug: string) {
    return GLOSSARY.find((t) => t.slug === slug);
}
