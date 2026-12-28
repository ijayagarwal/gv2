/**
 * schema.org JSON-LD builders. Every node uses only facts already stated on
 * the site. Render them with <JsonLd /> from src/components/seo/json-ld.tsx.
 *
 * Deliberately NOT included until the owner confirms the facts:
 * - Review / AggregateRating (testimonials have no verifiable public source)
 */
import {
    BRAND_DESCRIPTION,
    FOUNDING_YEAR,
    LEGAL_NAME,
    LOCATION,
    OFFICE_CITIES,
    SITE_NAME,
    SITE_URL,
    SOCIAL_PROFILES,
    SUPPORT_CLOSES,
    SUPPORT_EMAIL,
    SUPPORT_OPENS,
    WHATSAPP_URL,
} from "@/lib/site-config";

export type SchemaNode = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export function organizationSchema(): SchemaNode {
    return {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        // The domain tells this Ganges apart from the river in search and AI answers.
        alternateName: "ganges.world",
        disambiguatingDescription: "Sourcing agent and parcel forwarding service based in Jaipur, India. Not the river Ganges.",
        legalName: LEGAL_NAME,
        url: SITE_URL,
        logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/images/Ganges_logo.png`,
        },
        description: BRAND_DESCRIPTION,
        foundingDate: FOUNDING_YEAR,
        email: SUPPORT_EMAIL,
        address: {
            "@type": "PostalAddress",
            streetAddress: LOCATION.street,
            addressLocality: LOCATION.city,
            addressRegion: LOCATION.region,
            addressCountry: LOCATION.countryCode,
        },
        // Registered office is `address`; the cities Ganges operates from are `location`.
        location: OFFICE_CITIES.map((city) => ({
            "@type": "Place",
            name: `Ganges ${city}`,
            address: { "@type": "PostalAddress", addressLocality: city, addressCountry: LOCATION.countryCode },
        })),
        sameAs: Object.values(SOCIAL_PROFILES),
        contactPoint: [
            {
                "@type": "ContactPoint",
                contactType: "customer support",
                telephone: "+91-82098-93843",
                email: SUPPORT_EMAIL,
                url: WHATSAPP_URL,
                availableLanguage: ["English"],
                areaServed: "Worldwide",
                hoursAvailable: {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                    opens: SUPPORT_OPENS,
                    closes: SUPPORT_CLOSES,
                },
            },
        ],
    };
}

export function websiteSchema(): SchemaNode {
    return {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "ganges.world",
        description: BRAND_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID },
    };
}

interface ServiceInput {
    name: string;
    serviceType: string;
    description: string;
    path: string;
    /** A country name, or omit for worldwide. */
    areaServed?: string;
}

export function serviceSchema({ name, serviceType, description, path, areaServed }: ServiceInput): SchemaNode {
    return {
        "@type": "Service",
        "@id": `${abs(path)}#service-${serviceType.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name,
        serviceType,
        description,
        url: abs(path),
        provider: { "@id": ORGANIZATION_ID },
        areaServed: areaServed ? { "@type": "Country", name: areaServed } : "Worldwide",
    };
}

/** The four core services, as described on the home, how-it-works and sourcing pages. */
export const CORE_SERVICES: ServiceInput[] = [
    {
        name: "Package forwarding from India",
        serviceType: "Package forwarding",
        description:
            "A free virtual Indian address with a unique locker number. Ganges receives parcels from Indian stores, inspects them and ships them to the customer's door worldwide.",
        path: "/how-it-works",
    },
    {
        name: "Parcel consolidation",
        serviceType: "Parcel consolidation",
        description:
            "Ganges stores parcels in its India warehouse and combines purchases from multiple stores into one shipment with one tracking number to reduce international shipping cost.",
        path: "/how-it-works",
    },
    {
        name: "Sourcing agent in India",
        serviceType: "Sourcing agent",
        description:
            "Ganges finds verified makers across India, negotiates local prices, gets products custom-made to specification, inspects every order and exports it worldwide.",
        path: "/sourcing",
    },
    {
        name: "Bulk and B2B sourcing from India",
        serviceType: "Bulk sourcing",
        description:
            "Wholesale consignments, private-label and custom-packaged products sourced from Indian manufacturers, artisans and wholesale markets, consolidated and shipped worldwide.",
        path: "/sourcing",
    },
];

export function breadcrumbSchema(items: { name: string; path: string }[]): SchemaNode {
    const trail = [{ name: "Home", path: "/" }, ...items];
    return {
        "@type": "BreadcrumbList",
        itemListElement: trail.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: abs(item.path),
        })),
    };
}

export function howToSchema({
    name,
    description,
    path,
    steps,
}: {
    name: string;
    description: string;
    path: string;
    steps: { name: string; text: string }[];
}): SchemaNode {
    return {
        "@type": "HowTo",
        name,
        description,
        url: abs(path),
        step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.name,
            text: s.text,
        })),
    };
}

/** Only use when the same questions and answers are visible on the page. */
export function faqSchema(items: { question: string; answer: string }[]): SchemaNode {
    return {
        "@type": "FAQPage",
        mainEntity: items.map((q) => ({
            "@type": "Question",
            name: q.question,
            acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
    };
}

export function webPageSchema({
    name,
    description,
    path,
    type = "WebPage",
}: {
    name: string;
    description: string;
    path: string;
    type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}): SchemaNode {
    return {
        "@type": type,
        "@id": `${abs(path)}#webpage`,
        url: abs(path),
        name,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        inLanguage: "en",
    };
}

/** Glossary page: a DefinedTermSet whose terms link to their anchors. */
export function definedTermSetSchema({
    name,
    description,
    path,
    terms,
}: {
    name: string;
    description: string;
    path: string;
    terms: { slug: string; term: string; definition: string }[];
}): SchemaNode {
    const url = abs(path);
    return {
        "@type": "DefinedTermSet",
        "@id": `${url}#terms`,
        name,
        description,
        url,
        hasDefinedTerm: terms.map((t) => ({
            "@type": "DefinedTerm",
            "@id": `${url}#${t.slug}`,
            name: t.term,
            description: t.definition,
            url: `${url}#${t.slug}`,
            inDefinedTermSet: `${url}#terms`,
        })),
    };
}

/** A blog post. Author and publisher are the Ganges organisation (no named authors yet). */
export function blogPostingSchema({
    title,
    description,
    path,
    published,
    updated,
    image,
    keywords,
    section,
    wordCount,
}: {
    title: string;
    description: string;
    path: string;
    published: string;
    updated: string;
    image: string;
    keywords: string[];
    section: string;
    wordCount: number;
}): SchemaNode {
    const url = abs(path);
    return {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: title,
        description,
        url,
        mainEntityOfPage: url,
        datePublished: published,
        dateModified: updated,
        image: `${SITE_URL}${image}`,
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
        keywords: keywords.join(", "),
        articleSection: section,
        wordCount,
        inLanguage: "en",
    };
}
