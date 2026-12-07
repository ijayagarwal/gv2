import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { LastUpdated } from "@/components/content/last-updated";
import { GLOSSARY, GLOSSARY_LAST_REVIEWED, glossaryTerm } from "@/content/glossary";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, definedTermSetSchema, webPageSchema } from "@/lib/schema";

const PATH = "/glossary";
const TITLE = "Shipping & Sourcing Glossary: India Export Terms | Ganges";
const DESCRIPTION =
    "Plain-English definitions of virtual Indian address, parcel consolidation, volumetric weight, HS code, customs duty, DDP, MOQ, sourcing agent and more terms.";

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    ogHeadline: "Shipping and sourcing terms, explained",
    ogEyebrow: "Ganges glossary",
});

export default function GlossaryPage() {
    const letters = [...new Set(GLOSSARY.map((t) => t.term[0].toUpperCase()))];

    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={[
                    { ...webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH }), dateModified: GLOSSARY_LAST_REVIEWED },
                    breadcrumbSchema([{ name: "Glossary", path: PATH }]),
                    definedTermSetSchema({
                        name: "Ganges glossary of shipping and sourcing terms",
                        description: DESCRIPTION,
                        path: PATH,
                        terms: GLOSSARY,
                    }),
                ]}
            />

            <section className="bg-navy text-white pt-36 pb-16 px-6 md:px-12">
                <div className="max-w-4xl mx-auto">
                    <p className="text-saffron font-bold tracking-widest uppercase text-sm">Glossary</p>
                    <h1 className="mt-3 text-4xl md:text-6xl font-serif font-bold leading-tight">Shipping and sourcing terms, explained</h1>
                    <p className="mt-5 text-lg text-white/75 max-w-2xl">
                        The words you&apos;ll meet when you shop from India, ship internationally or source products from Indian makers — defined in plain English.
                    </p>
                    <LastUpdated date={GLOSSARY_LAST_REVIEWED} className="mt-6 !text-white/60" />
                </div>
            </section>

            <div className="max-w-4xl mx-auto px-6 md:px-12 py-14">
                <nav aria-label="Glossary terms A to Z" className="mb-12">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-navy/50 mb-3">{GLOSSARY.length} terms</h2>
                    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                        {GLOSSARY.map((t) => (
                            <li key={t.slug}>
                                <a href={`#${t.slug}`} className="text-navy/80 hover:text-saffron underline-offset-4 hover:underline">
                                    {t.term}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {letters.map((letter) => (
                    <section key={letter} aria-labelledby={`letter-${letter}`} className="mb-12">
                        <h2 id={`letter-${letter}`} className="text-3xl font-serif font-bold text-saffron border-b border-navy/10 pb-2 mb-6">
                            {letter}
                        </h2>
                        <div className="space-y-6">
                            {GLOSSARY.filter((t) => t.term[0].toUpperCase() === letter).map((t) => (
                                <div key={t.slug} id={t.slug} className="scroll-mt-32 rounded-2xl bg-white border border-navy/10 p-6">
                                    <h3 className="font-serif font-bold text-navy text-xl">{t.term}</h3>
                                    {t.aka && <p className="text-sm text-navy/55 mt-1">Also called: {t.aka.join(", ")}</p>}
                                    <div className="mt-3 text-navy/80 leading-relaxed">
                                        <p>{t.definition}</p>
                                        {t.related && t.related.length > 0 && (
                                            <p className="mt-3 text-sm text-navy/60">
                                                Related:{" "}
                                                {t.related
                                                    .map((slug) => glossaryTerm(slug))
                                                    .filter((r) => r !== undefined)
                                                    .map((r, i) => (
                                                        <span key={r.slug}>
                                                            {i > 0 && ", "}
                                                            <a href={`#${r.slug}`} className="text-saffron hover:text-navy">
                                                                {r.term}
                                                            </a>
                                                        </span>
                                                    ))}
                                            </p>
                                        )}
                                        {t.link && (
                                            <Link
                                                href={t.link.href}
                                                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:text-navy"
                                            >
                                                {t.link.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}

                <p className="mt-16 text-navy/70">
                    Have a question these definitions don&apos;t cover? See the{" "}
                    <Link href="/faq" className="text-saffron underline underline-offset-4">
                        Ganges FAQ
                    </Link>
                    .
                </p>
            </div>
        </main>
    );
}
