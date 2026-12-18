/**
 * Answer-first block: a question heading, then a short, quotable direct
 * answer (40–60 words), then optional supporting detail. Built for readers
 * who skim and for AI engines that lift a single passage.
 */
export function AnswerBlock({
    id,
    question,
    answer,
    children,
    headingLevel = "h2",
}: {
    id?: string;
    question: string;
    answer: string;
    children?: React.ReactNode;
    headingLevel?: "h2" | "h3";
}) {
    const Heading = headingLevel;
    return (
        <section id={id} className="scroll-mt-32" aria-labelledby={id ? `${id}-q` : undefined}>
            <Heading id={id ? `${id}-q` : undefined} className="font-serif font-bold text-navy text-2xl md:text-3xl leading-tight">
                {question}
            </Heading>
            <p className="mt-4 text-lg text-navy/85 leading-relaxed border-l-4 border-saffron pl-5">{answer}</p>
            {children && <div className="mt-6 text-navy/75 leading-relaxed space-y-4">{children}</div>}
        </section>
    );
}
