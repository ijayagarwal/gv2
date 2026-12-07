import type { SchemaNode } from "@/lib/schema";

/**
 * Server-rendered JSON-LD block. Pass one node or several; they are emitted
 * as a single @graph so nodes can reference each other by @id.
 */
export function JsonLd({ data }: { data: SchemaNode | SchemaNode[] }) {
    const graph = Array.isArray(data) ? data : [data];
    // Escape "<" so a value can never close the <script> tag early.
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
