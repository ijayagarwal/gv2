/**
 * Comparison tables shown on pages and repeated in /llms-full.txt.
 * Qualitative only: no prices or percentages the owner hasn't confirmed.
 */
export interface ComparisonTable {
    caption: string;
    columns: readonly string[];
    rows: readonly (readonly string[])[];
}

export { CONSOLIDATION_COMPARISON } from "@/content/shipping";

/** Drawn from the "Two Ways to Buy From India" section of /sourcing. */
export const PROXY_VS_SOURCING: ComparisonTable = {
    caption: "Proxy shopping vs the Ganges sourcing agent service",
    columns: ["", "Proxy shopping", "Sourcing agent service"],
    rows: [
        ["Best when", "The product is already sold online in India", "The product isn't online, or you need it custom-made or in bulk"],
        ["Who buys", "You order from the store (or use Personal Shopper)", "Ganges finds the maker and buys for you"],
        ["Customisation", "As sold by the store", "Made to your specification: material, size, finish, branding, packaging"],
        ["Quantity", "Single items", "One piece to a full container; no minimum for most categories"],
        ["Quality checks", "Photo of each item on request", "Sample approval, then photo and video checks on every order"],
        ["How to start", "Sign up for a free Indian address", "Send a photo, link or description on WhatsApp"],
    ],
};
