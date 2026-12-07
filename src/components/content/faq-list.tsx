import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FaqItem } from "@/content/faqs";

/**
 * Always-visible question/answer list (no accordion), so every answer is
 * in the HTML and readable without interaction. Pair with faqSchema() using
 * the same items.
 */
export function FaqList({
    items,
    headingLevel = "h3",
    tone = "light",
}: {
    items: FaqItem[];
    headingLevel?: "h2" | "h3";
    tone?: "light" | "cream";
}) {
    const Heading = headingLevel;
    return (
        <div className="grid gap-4 md:gap-5">
            {items.map((item) => (
                <div
                    key={item.id}
                    id={item.id}
                    className={`scroll-mt-32 rounded-2xl border border-navy/10 p-6 md:p-7 ${tone === "cream" ? "bg-cream" : "bg-white"}`}
                >
                    <Heading className="font-serif font-bold text-navy text-lg md:text-xl leading-snug">{item.question}</Heading>
                    <div className="mt-3 text-navy/75 leading-relaxed">
                        <p>{item.answer}</p>
                        {item.link && <FaqLink href={item.link.href} label={item.link.label} />}
                    </div>
                </div>
            ))}
        </div>
    );
}

function FaqLink({ href, label }: { href: string; label: string }) {
    const className = "mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron hover:text-navy transition-colors";
    const content = (
        <>
            {label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </>
    );
    return href.startsWith("/") ? (
        <Link href={href} className={className}>
            {content}
        </Link>
    ) : (
        <a href={href} className={className}>
            {content}
        </a>
    );
}
