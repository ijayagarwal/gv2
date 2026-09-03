import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sourcing Agent in India | Source & Custom-Make Any Product",
    description:
        "Beyond proxy shopping, Ganges is your trusted sourcing agent from India. Tell us what you want — we find the maker, get it crafted to your specification, inspect it and ship it worldwide.",
    keywords: [
        "India sourcing agent",
        "sourcing from India",
        "custom manufacturing India",
        "private label India",
        "bulk sourcing India",
        "product sourcing agent",
    ],
    openGraph: {
        title: "Your Trusted Sourcing Agent from India | Ganges",
        description:
            "Whatever you want from India, we will help you source the products and craft them accordingly.",
        url: "https://ganges-web.vercel.app/sourcing",
        type: "website",
    },
};

export default function SourcingLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
