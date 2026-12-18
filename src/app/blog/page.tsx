import Link from "next/link";
import { BlogHero, Breadcrumbs, PostCard } from "@/components/blog/blog-ui";
import { JsonLd } from "@/components/seo/json-ld";
import { BLOG_CATEGORIES } from "@/content/blog/categories";
import { getAllPosts, postsInCategory } from "@/lib/blog";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

const PATH = "/blog";
const TITLE = "Ganges Blog: Guides to Shipping, Shopping & Sourcing from India";
const DESCRIPTION =
    "Practical guides to shipping from India, shopping Indian stores from abroad, customs rules by country, festive gifting and sourcing products from Indian makers.";

export const metadata = {
    ...buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, ogHeadline: "Guides to shipping, shopping and sourcing from India", ogEyebrow: "Ganges blog" }),
    alternates: { canonical: PATH, types: { "application/rss+xml": `${SITE_URL}/blog/rss.xml` } },
};

export default function BlogHubPage() {
    const posts = getAllPosts();
    const pillars = posts.filter((p) => p.pillar);

    return (
        <main className="min-h-screen bg-cream">
            <JsonLd
                data={[
                    {
                        ...webPageSchema({ name: TITLE, description: DESCRIPTION, path: PATH, type: "CollectionPage" }),
                        hasPart: posts.map((p) => ({ "@id": `${SITE_URL}/blog/${p.slug}#article` })),
                    },
                    breadcrumbSchema([{ name: "Blog", path: PATH }]),
                ]}
            />
            <BlogHero
                eyebrow="Ganges blog"
                title="Guides to shipping, shopping and sourcing from India"
                intro="Straight, practical answers: how international shipping from India is priced, what each country charges at the border, how to buy from Indian stores, and how to source from Indian makers safely."
            >
                <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />
            </BlogHero>

            <div className="mx-auto max-w-6xl px-6 py-14 md:px-12">
                <nav aria-label="Blog categories">
                    <ul className="flex flex-wrap gap-3">
                        {BLOG_CATEGORIES.map((c) => (
                            <li key={c.slug}>
                                <Link
                                    href={`/blog/category/${c.slug}`}
                                    className="inline-block rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-saffron hover:text-saffron-dark"
                                >
                                    {c.name} <span className="text-navy/40">({postsInCategory(c.slug).length})</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {pillars.length > 0 && (
                    <section className="mt-14" aria-labelledby="start-here">
                        <h2 id="start-here" className="font-serif text-3xl font-bold text-navy">
                            Start here: complete guides
                        </h2>
                        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {pillars.map((p) => (
                                <PostCard key={p.slug} post={p} />
                            ))}
                        </div>
                    </section>
                )}

                {BLOG_CATEGORIES.map((c) => {
                    const inCat = postsInCategory(c.slug).filter((p) => !p.pillar);
                    if (inCat.length === 0) return null;
                    return (
                        <section key={c.slug} className="mt-16" aria-labelledby={`cat-${c.slug}`}>
                            <div className="flex flex-wrap items-end justify-between gap-4">
                                <div>
                                    <h2 id={`cat-${c.slug}`} className="font-serif text-3xl font-bold text-navy">
                                        {c.name}
                                    </h2>
                                    <p className="mt-2 max-w-2xl text-navy/65">{c.description}</p>
                                </div>
                                <Link href={`/blog/category/${c.slug}`} className="text-sm font-bold text-saffron-dark hover:underline">
                                    All {c.name.toLowerCase()} →
                                </Link>
                            </div>
                            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {inCat.slice(0, 6).map((p) => (
                                    <PostCard key={p.slug} post={p} />
                                ))}
                            </div>
                        </section>
                    );
                })}
            </div>
        </main>
    );
}
