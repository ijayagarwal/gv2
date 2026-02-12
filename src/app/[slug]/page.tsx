
import { notFound } from "next/navigation";
import { COUNTRIES } from "@/lib/country-data";
import CountryPageContent from "@/components/country-page-content";

export async function generateStaticParams() {
    // All countries now have explicit pages (e.g. /usa, /uk, etc.)
    // We return an empty array here so Next.js doesn't try to generate
    // static pages for them via this catch-all route, which would cause
    // duplicate route conflicts during build.
    return [];
}

export default function CountryPage({ params }: { params: { slug: string } }) {
    const { slug } = params;
    const country = COUNTRIES.find((c) => c.slug === slug);

    if (!country) {
        return notFound();
    }

    return <CountryPageContent country={country} />;
}
