import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnswerBlock } from "@/components/content/answer-block";
import { Breadcrumbs } from "@/components/blog/blog-ui";
import { JsonLd } from "@/components/seo/json-ld";
import { MARKETPLACES } from "@/content/marketplaces";
import { SHOP_INDIA_LAST_MODIFIED, SHOP_INDIA_STORES } from "@/content/shop-india/stores";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { DASHBOARD_URL, FREE_STORAGE_DAYS, SITE_URL } from "@/lib/site-config";

const PATH = "/shop-india";
const TITLE = "Shop Indian Online Stores from Abroad | Ganges";
const DESCRIPTION =
    "Buy from Amazon India, Flipkart, Myntra, Nykaa, Meesho, AJIO and any Indian store from abroad. Ship to a free Ganges Indian address and we forward worldwide.";

export const metadata = buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    ogHeadline: "Shop any Indian online store from anywhere",
    ogEyebrow: "Shop India",
});

const ANSWER = `Yes. Most Indian online stores deliver only to Indian addresses, so you order to a free Ganges Indian address instead. Ganges receives every parcel, stores it free for ${FREE_STORAGE_DAYS} days, consolidates your orders from different stores into one shipment and ships it to your door abroad.`;

export default function ShopIndiaHubPage() {
    const featured = new Set(SHOP_INDIA_STORES.map((s) => s.name));
    const others = MARKETPLACES.map((m) => m.name).filter((n) => !featured.has(n));

    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={[
                    {
                        ...webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH, type: "CollectionPage" }),
                        dateModified: SHOP_INDIA_LAST_MODIFIED,
                        hasPart: SHOP_INDIA_STORES.map((s) => ({ "@type": "WebPage", url: `${SITE_URL}/shop-india/${s.slug}`, name: `Shop ${s.name} from abroad` })),
                    },
                    breadcrumbSchema([{ name: "Shop India", path: PATH }]),
                ]}
            />
            <section className="bg-navy px-6 pb-16 pt-36 text-white md:px-12">
                <div className="mx-auto max-w-5xl">
                    <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Shop India" }]} />
                    <p className="mt-6 text-sm font-bold uppercase tracking-widest text-saffron">Shop India</p>
                    <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl">Shop Indian online stores from anywhere in the world</h1>
                    <p className="mt-5 max-w-3xl text-lg text-white/75">
                        Store-by-store guides to buying from India&apos;s biggest shopping sites and getting your order delivered abroad.
                    </p>
                </div>
            </section>

            <div className="mx-auto max-w-5xl space-y-16 px-6 py-16 md:px-12">
                <AnswerBlock id="can-i" question="Can I shop Indian online stores from outside India?" answer={ANSWER} />

                <section aria-labelledby="stores">
                    <h2 id="stores" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                        Store guides
                    </h2>
                    <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {SHOP_INDIA_STORES.map((s) => (
                            <Link
                                key={s.slug}
                                href={`/shop-india/${s.slug}`}
                                className="group rounded-2xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-lg"
                            >
                                <p className="text-xs font-bold uppercase tracking-wider text-saffron-dark">{s.domain}</p>
                                <h3 className="mt-2 font-serif text-xl font-bold text-navy">Shop {s.name} from abroad</h3>
                                <p className="mt-2 text-sm text-navy/70">{s.what}</p>
                                <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-navy group-hover:text-saffron-dark">
                                    Read the guide <ArrowRight className="h-4 w-4" aria-hidden />
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="any-store">
                    <h2 id="any-store" className="font-serif text-2xl font-bold text-navy md:text-3xl">
                        Any other Indian store works too
                    </h2>
                    <p className="mt-4 text-navy/75">
                        Your Ganges address works on any Indian site or seller that delivers within India, including {others.join(", ")}, independent
                        brand websites, and Instagram and WhatsApp sellers. Check the{" "}
                        <Link href="/prohibited-items" className="font-semibold underline underline-offset-2">
                            prohibited items list
                        </Link>{" "}
                        and{" "}
                        <Link href="/how-it-works" className="font-semibold underline underline-offset-2">
                            how Ganges works
                        </Link>{" "}
                        before you order.
                    </p>
                    <a href={DASHBOARD_URL} className="mt-8 inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-3.5 font-bold text-navy hover:bg-saffron-light">
                        Get your free Indian address <ArrowRight className="h-4 w-4" aria-hidden />
                    </a>
                </section>
            </div>
        </main>
    );
}
