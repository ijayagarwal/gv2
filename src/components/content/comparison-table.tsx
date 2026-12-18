import type { ComparisonTable as Table } from "@/content/comparisons";

/** Accessible comparison table; scrolls horizontally on narrow screens. */
export function ComparisonTable({ table }: { table: Table }) {
    const [corner, ...headers] = table.columns;
    return (
        <div className="overflow-x-auto rounded-2xl border border-navy/10 bg-white">
            <table className="w-full min-w-[560px] text-left text-sm md:text-base">
                <caption className="text-left font-serif font-bold text-navy text-lg px-5 pt-5 pb-3">{table.caption}</caption>
                <thead>
                    <tr className="bg-navy text-white">
                        <th scope="col" className="px-5 py-3 font-semibold">
                            <span className="sr-only">{corner || "Feature"}</span>
                        </th>
                        {headers.map((h) => (
                            <th key={h} scope="col" className="px-5 py-3 font-semibold">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {table.rows.map(([label, ...cells]) => (
                        <tr key={label} className="border-t border-navy/10 even:bg-cream/60">
                            <th scope="row" className="px-5 py-3 font-semibold text-navy align-top">
                                {label}
                            </th>
                            {cells.map((cell, i) => (
                                <td key={i} className="px-5 py-3 text-navy/75 align-top">
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
