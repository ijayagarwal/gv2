import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnswerBlock } from "@/components/content/answer-block";
import { ComparisonTable } from "@/components/content/comparison-table";
import { FaqList } from "@/components/content/faq-list";
import { JsonLd } from "@/components/seo/json-ld";
import { CONSOLIDATION_COMPARISON } from "@/content/comparisons";
import { faqItems, type FaqItem } from "@/content/faqs";
import { SOURCING_COMPARISON, SOURCING_FEE_FAQS, SOURCING_NOT_NEEDED } from "@/content/sourcing";
import { faqSchema } from "@/lib/schema";
import { FREE_STORAGE_DAYS } from "@/lib/site-config";

/**
 * Answer-first explainer + FAQ sections, rendered on the server and slotted
 * into the home, how-it-works and sourcing pages. Each FAQ block emits
 * FAQPage JSON-LD for exactly the questions it shows.
 */

/** Direct answers that appear only in these sections (40–60 words each). */
export const SECTION_ANSWERS = {
    packageForwarding: {
        question: "What is a package forwarding service in India?",
        answer: `A package forwarding service in India gives you an Indian delivery address so you can buy from Indian online stores that only ship domestically. The forwarder receives your orders, stores and consolidates them, and ships them to you abroad. Ganges does this with a free virtual address, ${FREE_STORAGE_DAYS} days of free storage and worldwide shipping.`,
    },
    consolidationSavings: {
        question: "How does parcel consolidation lower shipping costs?",
        answer: `Consolidation replaces several small international shipments with one. You pay one shipping charge instead of many, and repacking removes the empty space in retail boxes, which lowers the volumetric weight couriers charge on. Ganges keeps your parcels free for ${FREE_STORAGE_DAYS} days so you can combine everything you buy into one box.`,
    },
    whenToUseSourcing: {
        question: "When should you use a sourcing agent instead of shopping online?",
        answer: "Use a sourcing agent when the product isn't sold online in India, when you need it made to your own design, size or branding, or when you're buying in bulk. Shop online yourself, with a forwarding address, when the exact item is already listed on an Indian store.",
    },
} as const;

function FaqBlock({ title, items, moreHref = "/faq" }: { title: string; items: FaqItem[]; moreHref?: string }) {
    return (
        <section aria-labelledby={`${title.replace(/\W+/g, "-").toLowerCase()}-faq`}>
            <JsonLd data={faqSchema(items.map((f) => ({ question: f.question, answer: f.answer })))} />
            <h2
                id={`${title.replace(/\W+/g, "-").toLowerCase()}-faq`}
                className="font-serif font-bold text-navy text-2xl md:text-3xl mb-6"
            >
                {title}
            </h2>
            <FaqList items={items} />
            <Link
                href={moreHref}
                className="mt-6 inline-flex items-center gap-2 font-semibold text-navy hover:text-saffron transition-colors"
            >
                See all questions <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
        </section>
    );
}

function Wrapper({ children, tone = "cream" }: { children: React.ReactNode; tone?: "cream" | "white" }) {
    return (
        <div className={`${tone === "cream" ? "bg-cream" : "bg-white"} py-20 px-6 md:px-12`}>
            <div className="max-w-4xl mx-auto space-y-16">{children}</div>
        </div>
    );
}

/** Home page: entity answer + the questions new visitors ask first. */
export function HomeKnowledge() {
    const [whatIs, ...rest] = faqItems([
        "what-is-ganges",
        "is-address-free",
        "which-stores",
        "free-storage",
        "how-priced",
        "which-countries",
        "what-does-sourcing-agent-do",
    ]);
    return (
        <Wrapper tone="white">
            <AnswerBlock id="what-is-ganges-answer" question={whatIs.question} answer={whatIs.answer}>
                <ul className="grid sm:grid-cols-3 gap-4 not-prose">
                    <Fact title="Free Indian address" text="Your own address and locker number, free to sign up." />
                    <Fact title={`${FREE_STORAGE_DAYS} days free storage`} text="Shop at your pace; ship everything together." />
                    <Fact title="Sourcing agent in India" text="Custom, bulk and hard-to-find products, inspected before export." />
                </ul>
            </AnswerBlock>
            <FaqBlock title="Questions about shopping from India" items={rest} />
        </Wrapper>
    );
}

function Fact({ title, text }: { title: string; text: string }) {
    return (
        <li className="rounded-2xl bg-cream border border-navy/10 p-5">
            <p className="font-bold text-navy">{title}</p>
            <p className="mt-1 text-sm text-navy/70">{text}</p>
        </li>
    );
}

/** How it works: package forwarding explained, comparison table, FAQ. */
export function ShippingKnowledge() {
    const priced = faqItems(["how-priced"])[0];
    return (
        <Wrapper>
            <AnswerBlock id="package-forwarding" {...SECTION_ANSWERS.packageForwarding} />
            <AnswerBlock id="consolidation" {...SECTION_ANSWERS.consolidationSavings}>
                <ComparisonTable table={CONSOLIDATION_COMPARISON} />
            </AnswerBlock>
            <AnswerBlock id="shipping-cost" question={priced.question} answer={priced.answer}>
                <p>
                    New to the terms? See{" "}
                    <Link href="/glossary#volumetric-weight" className="text-saffron underline underline-offset-4">
                        volumetric weight
                    </Link>
                    ,{" "}
                    <Link href="/glossary#chargeable-weight" className="text-saffron underline underline-offset-4">
                        chargeable weight
                    </Link>{" "}
                    and{" "}
                    <Link href="/glossary#customs-duty" className="text-saffron underline underline-offset-4">
                        customs duty
                    </Link>{" "}
                    in the glossary.
                </p>
            </AnswerBlock>
            <FaqBlock
                title="Shipping and storage questions"
                items={faqItems([
                    "get-indian-address",
                    "checkout-address",
                    "free-storage",
                    "see-items",
                    "insurance",
                    "prohibited",
                    "lost-damaged",
                ])}
            />
        </Wrapper>
    );
}

/**
 * Sourcing: what an agent does, when to use one, comparison, FAQ.
 * The fee questions and the comparison's Fee row are /sourcing-only content
 * (src/content/sourcing.ts). "What can be sourced" is left out here because
 * the page's categories section already answers it; it stays on /faq.
 */
export function SourcingKnowledge() {
    const [what, ...shared] = faqItems(["what-does-sourcing-agent-do", "minimum-order", "sourcing-quality", "sourcing-start"]);
    return (
        <Wrapper tone="white">
            <AnswerBlock id="what-is-a-sourcing-agent" question={what.question} answer={what.answer} />
            <AnswerBlock id="sourcing-vs-shopping" {...SECTION_ANSWERS.whenToUseSourcing}>
                <ComparisonTable table={SOURCING_COMPARISON} />
            </AnswerBlock>
            <AnswerBlock id="when-you-do-not-need-an-agent" question={SOURCING_NOT_NEEDED.question} answer={SOURCING_NOT_NEEDED.answer}>
                <ul className="list-disc space-y-2 pl-5">
                    {SOURCING_NOT_NEEDED.points.map((point) => (
                        <li key={point.title}>
                            <strong className="font-semibold text-navy">{point.title}.</strong> {point.desc}
                        </li>
                    ))}
                </ul>
                <p>
                    See a{" "}
                    <Link href="/blog/sourcing-agent-india-guide#what-a-sourcing-agent-costs" className="font-semibold text-navy underline underline-offset-4 hover:text-saffron-dark">
                        full cost example with shipping and duty
                    </Link>{" "}
                    in our sourcing guide.
                </p>
            </AnswerBlock>
            <FaqBlock title="Sourcing questions" items={[...SOURCING_FEE_FAQS, ...shared]} />
        </Wrapper>
    );
}
