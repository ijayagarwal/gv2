import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { blogCategory } from "@/content/blog/categories";
import type { BlogPostMeta } from "@/lib/blog";
import {
    DASHBOARD_URL,
    OFFICES_DISPLAY,
    SITE_URL,
    SOURCING_FEE_FIRST_ORDER,
    SOURCING_FEE_REPEAT_ORDER,
    WHATSAPP_MESSAGES,
} from "@/lib/site-config";

export function formatDate(iso: string) {
    return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export function PostCard({ post, headingLevel = "h3" }: { post: BlogPostMeta; headingLevel?: "h2" | "h3" }) {
    const H = headingLevel;
    return (
        <article className="group relative flex flex-col rounded-2xl border border-navy/10 bg-white p-6 transition-shadow hover:shadow-lg">
            <p className="text-xs font-bold uppercase tracking-wider text-saffron-dark">{blogCategory(post.category).name}</p>
            <H className="mt-2 font-serif text-xl font-bold leading-snug text-navy">
                <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-navy-light">
                    {post.title}
                </Link>
            </H>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/70">{post.description}</p>
            <p className="mt-5 flex items-center gap-2 text-xs text-navy/50">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                {post.readingMinutes} min read · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </p>
        </article>
    );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/60">
                {items.map((item, i) => (
                    <li key={item.name} className="flex items-center gap-2">
                        {i > 0 && <span aria-hidden>/</span>}
                        {item.href ? (
                            <Link href={item.href} className="hover:text-saffron">
                                {item.name}
                            </Link>
                        ) : (
                            <span aria-current="page" className="text-white/80">
                                {item.name}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

/** Plain share links (no third-party scripts). */
export function ShareLinks({ path, title }: { path: string; title: string }) {
    const url = encodeURIComponent(`${SITE_URL}${path}`);
    const text = encodeURIComponent(title);
    const links = [
        { name: "WhatsApp", href: `https://wa.me/?text=${text}%20${url}` },
        { name: "X", href: `https://x.com/intent/post?text=${text}&url=${url}` },
        { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
        { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
        { name: "Email", href: `mailto:?subject=${text}&body=${url}` },
    ];
    return (
        <div>
            <p className="text-xs font-bold uppercase tracking-wider text-navy/50">Share this guide</p>
            <ul className="mt-3 flex flex-wrap gap-2">
                {links.map((l) => (
                    <li key={l.name}>
                        <a
                            href={l.href}
                            target={l.name === "Email" ? undefined : "_blank"}
                            rel="noopener noreferrer"
                            className="inline-block rounded-full border border-navy/15 bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:border-saffron hover:text-saffron-dark"
                            aria-label={`Share on ${l.name}`}
                        >
                            {l.name}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/** End-of-post call to action. Sourcing posts lead with WhatsApp; shipping posts with sign-up. */
export function PostCta({ category, path }: { category: string; path: string }) {
    const sourcing = category === "sourcing-and-b2b";
    return (
        <section className="mt-16 rounded-3xl bg-navy p-8 text-white md:p-12" aria-labelledby="post-cta-title" data-cta-scope="blog" data-cta-location="blog_post_end">
            <h2 id="post-cta-title" className="font-serif text-2xl font-bold md:text-3xl">
                {sourcing ? "Need something made or sourced in India?" : "Ready to shop India from anywhere?"}
            </h2>
            <p className="mt-3 max-w-2xl text-white/75">
                {sourcing
                    ? "Send Ganges a photo, link or description on WhatsApp. We find the maker, inspect the goods and ship them to you."
                    : "Get a free Indian address in minutes, shop any Indian store, and Ganges consolidates and ships your parcels to your door."}
            </p>
            {sourcing && (
                <p className="mt-3 max-w-2xl text-white/75">
                    <strong className="font-semibold text-saffron">Our fee: {SOURCING_FEE_FIRST_ORDER}% of the product cost on your first order, {SOURCING_FEE_REPEAT_ORDER}% from your second.</strong>{" "}
                    Quotes are free. Our team works from {OFFICES_DISPLAY}.
                </p>
            )}
            {!sourcing && (
                <p className="mt-3 max-w-2xl text-white/75">
                    New to Ganges? See{" "}
                    <Link href="/how-it-works" className="font-semibold text-white underline underline-offset-4 hover:text-saffron">
                        how it works
                    </Link>
                    . Not sold online? Our{" "}
                    <Link href="/sourcing" className="font-semibold text-white underline underline-offset-4 hover:text-saffron">
                        sourcing agents in India
                    </Link>{" "}
                    can find it or have it made. The fee is {SOURCING_FEE_FIRST_ORDER}% of the product cost on your first order.
                </p>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
                {sourcing ? (
                    <>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.sourcing} size="lg">
                            Send your requirement
                        </WhatsAppButton>
                        <Link href="/sourcing" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 font-bold hover:border-saffron hover:text-saffron">
                            How sourcing works <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                    </>
                ) : (
                    <>
                        <a
                            href={DASHBOARD_URL}
                            data-cta="blog-signup"
                            className="inline-flex items-center gap-2 rounded-full bg-saffron px-8 py-4 font-bold text-navy hover:bg-saffron-light"
                        >
                            Get your free Indian address <ArrowRight className="h-4 w-4" aria-hidden />
                        </a>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.guide(`${SITE_URL}${path}`)} variant="outline" size="lg">
                            Ask on WhatsApp
                        </WhatsAppButton>
                    </>
                )}
            </div>
        </section>
    );
}

/**
 * Shown on customs guides, which describe each country's rules. Ganges has its
 * own, stricter list, so the reader must check that too before buying.
 */
export function GuideServiceNote({ slug, place }: { slug: string; place: string }) {
    const link = "font-semibold text-navy underline underline-offset-4 hover:text-saffron-dark";
    return (
        <aside className="mt-12 rounded-2xl border border-saffron/40 bg-saffron/10 p-6 leading-relaxed text-navy/80" aria-labelledby="guide-service">
            <h2 id="guide-service" className="font-serif text-xl font-bold text-navy">
                Before you buy: check our list too
            </h2>
            <p className="mt-2">
                This guide covers the customs rules in {place}. Some items that customs may allow are still on the Ganges{" "}
                <Link href="/prohibited-items" className={link}>
                    prohibited items list
                </Link>
                , such as coffee, rice and lentils. For our services and fees, see{" "}
                <Link href={`/${slug}`} className={link}>
                    shipping and sourcing for {place}
                </Link>
                .
            </p>
        </aside>
    );
}

export function BlogHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
    return (
        <section className="bg-navy px-6 pb-14 pt-36 text-white md:px-12">
            <div className="mx-auto max-w-5xl">
                {children}
                <p className="mt-6 text-sm font-bold uppercase tracking-widest text-saffron">{eyebrow}</p>
                <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
                {intro && <p className="mt-5 max-w-3xl text-lg text-white/75">{intro}</p>}
            </div>
        </section>
    );
}
