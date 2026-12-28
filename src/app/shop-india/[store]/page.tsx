import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, TriangleAlert } from "lucide-react";
import { AnswerBlock } from "@/components/content/answer-block";
import { LastUpdated } from "@/components/content/last-updated";
import { Breadcrumbs, PostCard } from "@/components/blog/blog-ui";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SHOP_INDIA_STORES, shopIndiaStore } from "@/content/shop-india/stores";
import { getPost } from "@/lib/blog";
import { breadcrumbSchema, faqSchema, howToSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { DASHBOARD_URL, FREE_STORAGE_DAYS, WHATSAPP_MESSAGES } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
    return SHOP_INDIA_STORES.map((s) => ({ store: s.slug }));
}

type Props = { params: Promise<{ store: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const s = shopIndiaStore((await params).store);
    if (!s) return {};
    return buildMetadata({
        title: `Shop ${s.name} from Abroad & Ship Internationally | Ganges`,
        description: `How to buy from ${s.name} (${s.domain}) outside India: use a free Ganges Indian address, consolidate your orders and ship worldwide. Tips and restricted items.`.slice(0, 160),
        path: `/shop-india/${s.slug}`,
        ogHeadline: `Shop ${s.name} from anywhere in the world`,
        ogEyebrow: "Shop India with Ganges",
    });
}

export default async function ShopIndiaStorePage({ params }: Props) {
    const s = shopIndiaStore((await params).store);
    if (!s) notFound();
    const path = `/shop-india/${s.slug}`;
    const related = s.relatedPosts.map((slug) => {
        const p = getPost(slug);
        if (!p) throw new Error(`[shop-india] ${s.slug}: related post "${slug}" does not exist`);
        return p;
    });
    const steps = [
        { name: "Get your free Indian address", text: "Sign up on the Ganges dashboard and copy your Indian address with its unique locker number." },
        { name: `Order on ${s.name}`, text: `Add your Ganges address as the delivery address on ${s.domain} and pay online.` },
        { name: "Ganges receives and stores it", text: `The parcel arrives at the Ganges warehouse in India and is stored free for ${FREE_STORAGE_DAYS} days while you shop other stores.` },
        { name: "Consolidate and ship", text: "Ganges combines your parcels into one shipment and ships it to your door with one tracking number." },
    ];
    const title = `How to shop ${s.name} from abroad`;

    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={[
                    { ...webPageSchema({ name: title, description: s.answer, path }), dateModified: s.updated },
                    breadcrumbSchema([
                        { name: "Shop India", path: "/shop-india" },
                        { name: s.name, path },
                    ]),
                    howToSchema({ name: `How to buy from ${s.name} and ship it internationally`, description: s.answer, path, steps }),
                    faqSchema(s.faq.map((f) => ({ question: f.q, answer: f.a }))),
                ]}
            />

            <section data-cta-location="hero" className="bg-navy px-6 pb-16 pt-36 text-white md:px-12">
                <div className="mx-auto max-w-5xl">
                    <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Shop India", href: "/shop-india" }, { name: s.name }]} />
                    <p className="mt-6 text-sm font-bold uppercase tracking-widest text-saffron">{s.domain} · international shipping</p>
                    <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl">
                        Shop {s.name} from abroad and ship it to your door
                    </h1>
                    <p className="mt-5 max-w-3xl text-lg text-white/75">{s.what}</p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a href={DASHBOARD_URL} className="inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-3.5 font-bold text-navy hover:bg-saffron-light">
                            Get your free Indian address <ArrowRight className="h-4 w-4" aria-hidden />
                        </a>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.store(s.name)} variant="outline">
                            Ask a question
                        </WhatsAppButton>
                    </div>
                    <LastUpdated date={s.updated} className="mt-6 !text-white/60" />
                </div>
            </section>

            <div className="mx-auto max-w-5xl space-y-16 px-6 py-16 md:px-12">
                <AnswerBlock id="how" question={`How do I buy from ${s.name} and ship it abroad?`} answer={s.answer}>
                    <ol className="grid gap-4 md:grid-cols-2">
                        {steps.map((step, i) => (
                            <li key={step.name} className="rounded-2xl border border-navy/10 bg-white p-5">
                                <p className="text-sm font-bold text-saffron-dark">Step {i + 1}</p>
                                <p className="mt-1 font-bold text-navy">{step.name}</p>
                                <p className="mt-1 text-sm text-navy/70">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </AnswerBlock>

                <section aria-labelledby="best-for">
                    <h2 id="best-for" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                        What people buy from {s.name}
                    </h2>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {s.bestFor.map((b) => (
                            <li key={b} className="flex gap-3 rounded-xl bg-white p-4 text-navy/80">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-saffron-dark" aria-hidden /> {b}
                            </li>
                        ))}
                    </ul>
                    {s.sales && <p className="mt-6 text-navy/70">{s.sales} With free storage you can buy in the sale and ship later with your other orders.</p>}
                </section>

                <section aria-labelledby="tips">
                    <h2 id="tips" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                        Tips for ordering from {s.name} to your Ganges address
                    </h2>
                    <div className="mt-6 grid gap-5 md:grid-cols-2">
                        {s.tips.map((t) => (
                            <div key={t.title} className="rounded-2xl border border-navy/10 bg-white p-6">
                                <h3 className="font-bold text-navy">{t.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-navy/75">{t.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="watch-out" className="rounded-3xl border border-saffron/40 bg-saffron/10 p-8">
                    <h2 id="watch-out" className="flex items-center gap-3 font-serif text-2xl font-bold text-navy">
                        <TriangleAlert className="h-6 w-6 text-saffron-dark" aria-hidden /> Check before you buy
                    </h2>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-navy/80">
                        {s.watchOut.map((w) => (
                            <li key={w}>{w}</li>
                        ))}
                    </ul>
                    <p className="mt-4 text-sm text-navy/70">
                        See the full{" "}
                        <Link href="/prohibited-items" className="font-semibold underline underline-offset-2">
                            prohibited and restricted items list
                        </Link>{" "}
                        before you order.
                    </p>
                </section>

                <section aria-labelledby="faq">
                    <h2 id="faq" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                        {s.name} international shipping: FAQ
                    </h2>
                    <div className="mt-6 space-y-4">
                        {s.faq.map((f) => (
                            <div key={f.q} className="rounded-2xl border border-navy/10 bg-white p-6">
                                <h3 className="font-bold text-navy">{f.q}</h3>
                                <p className="mt-2 leading-relaxed text-navy/75">{f.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="related">
                    <h2 id="related" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                        Helpful guides
                    </h2>
                    <div className="mt-6 grid gap-6 md:grid-cols-3">
                        {related.map((p) => (
                            <PostCard key={p.slug} post={p} />
                        ))}
                    </div>
                    <p className="mt-8 text-navy/70">
                        Shopping elsewhere too? See{" "}
                        <Link href="/shop-india" className="font-semibold underline underline-offset-2">
                            all Indian stores you can shop with Ganges
                        </Link>
                        .
                    </p>
                </section>
            </div>
        </main>
    );
}
