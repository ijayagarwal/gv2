import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { FaqList } from "@/components/content/faq-list";
import { LastUpdated } from "@/components/content/last-updated";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ALL_FAQS, FAQ_GROUPS, FAQ_LAST_REVIEWED } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { WHATSAPP_MESSAGES } from "@/lib/site-config";

const PATH = "/faq";
const TITLE = "Ganges FAQ: Shopping, Shipping & Sourcing from India";
const DESCRIPTION =
    "Answers about the Ganges virtual Indian address, free storage, parcel consolidation, shipping costs, insurance, prohibited items and our sourcing agent service.";

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    ogHeadline: "Your questions about shopping from India, answered",
    ogEyebrow: "Ganges FAQ",
});

export default function FaqPage() {
    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={[
                    { ...webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH }), dateModified: FAQ_LAST_REVIEWED },
                    breadcrumbSchema([{ name: "FAQ", path: PATH }]),
                    faqSchema(ALL_FAQS.map((f) => ({ question: f.question, answer: f.answer }))),
                ]}
            />

            <section className="bg-navy text-white pt-36 pb-16 px-6 md:px-12">
                <div className="max-w-4xl mx-auto">
                    <p className="text-saffron font-bold tracking-widest uppercase text-sm">Help centre</p>
                    <h1 className="mt-3 text-4xl md:text-6xl font-serif font-bold leading-tight">Frequently asked questions</h1>
                    <p className="mt-5 text-lg text-white/75 max-w-2xl">
                        Straight answers about shopping Indian stores from abroad, shipping from India, and using Ganges as your sourcing agent.
                    </p>
                    <LastUpdated date={FAQ_LAST_REVIEWED} className="mt-6 !text-white/60" />
                </div>
            </section>

            <div className="max-w-4xl mx-auto px-6 md:px-12 py-14">
                <nav aria-label="FAQ topics" className="mb-12">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-navy/50 mb-3">Jump to a topic</h2>
                    <ul className="flex flex-wrap gap-3">
                        {FAQ_GROUPS.map((g) => (
                            <li key={g.id}>
                                <a
                                    href={`#${g.id}`}
                                    className="inline-block rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-saffron hover:text-saffron transition-colors"
                                >
                                    {g.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="space-y-16">
                    {FAQ_GROUPS.map((group) => (
                        <section key={group.id} id={group.id} className="scroll-mt-32" aria-labelledby={`${group.id}-title`}>
                            <h2 id={`${group.id}-title`} className="text-2xl md:text-3xl font-serif font-bold text-navy mb-6">
                                {group.title}
                            </h2>
                            <FaqList items={group.items} />
                        </section>
                    ))}
                </div>

                <section data-cta-location="final_cta" className="mt-20 rounded-3xl bg-navy text-white p-8 md:p-12 text-center">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold">Didn&apos;t find your answer?</h2>
                    <p className="mt-3 text-white/75">
                        Message the Ganges team on WhatsApp, or look up a term in the{" "}
                        <Link href="/glossary" className="text-saffron underline underline-offset-4">
                            shipping and sourcing glossary
                        </Link>
                        .
                    </p>
                    <div className="mt-8 flex justify-center">
                        <WhatsAppButton message={WHATSAPP_MESSAGES.faq} size="lg">
                            Ask on WhatsApp
                        </WhatsAppButton>
                    </div>
                </section>
            </div>
        </main>
    );
}
