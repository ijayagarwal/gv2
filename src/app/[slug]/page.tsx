import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COUNTRIES, countryInSentence } from "@/lib/country-data";
import { CountryPage } from "@/components/pages/country-page";
import { JsonLd } from "@/components/seo/json-ld";
import { countryContent } from "@/content/countries";
import { countryGuide } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

/**
 * One route for every country landing page (/usa, /uk, /germany, ...).
 * URLs are unchanged from the old one-folder-per-country setup.
 * Only slugs in COUNTRIES are built; anything else is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
    return COUNTRIES.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

function findCountry(slug: string) {
    return COUNTRIES.find((c) => c.slug === slug);
}

function countryCopy(slug: string) {
    const country = findCountry(slug);
    if (!country) return null;
    const place = countryInSentence(country);
    const content = countryContent(slug);
    return {
        country,
        place,
        content,
        title: content?.title ?? `Ship from India to ${place}: Shop Indian Stores | Ganges`,
        description: content?.description ?? `Shop Amazon.in, Myntra, Flipkart and any Indian store with a free Indian address. Ganges consolidates your parcels and ships them from India to ${place}.`,
    };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const copy = countryCopy(slug);
    if (!copy) return {};
    return buildMetadata({
        title: copy.title,
        description: copy.description,
        path: `/${slug}`,
        ogHeadline: `Shop from India, ship to ${copy.place}`,
        ogEyebrow: "Package forwarding from India",
    });
}

export default async function CountryRoute({ params }: Props) {
    const { slug } = await params;
    const copy = countryCopy(slug);
    if (!copy) notFound();
    const path = `/${slug}`;
    const guide = countryGuide(slug);

    return (
        <>
            <JsonLd
                data={[
                    webPageSchema({ name: copy.title, description: copy.description, path }),
                    breadcrumbSchema([{ name: `Ship to ${copy.country.name}`, path }]),
                    serviceSchema({
                        name: `Package forwarding from India to ${copy.place}`,
                        serviceType: "Package forwarding",
                        description: copy.description,
                        path,
                        areaServed: copy.country.name,
                    }),
                    ...(copy.content
                        ? [
                              serviceSchema({
                                  name: `Sourcing agent in India for ${copy.place}`,
                                  serviceType: "Product sourcing",
                                  description: copy.content.description,
                                  path,
                                  areaServed: copy.country.name,
                              }),
                              faqSchema(copy.content.faqs),
                          ]
                        : []),
                ]}
            />
            <CountryPage
                country={copy.country}
                content={copy.content}
                guide={guide && { href: `/blog/${guide.slug}`, title: guide.title }}
            />
        </>
    );
}
