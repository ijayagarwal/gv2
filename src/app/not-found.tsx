import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COUNTRIES } from "@/lib/country-data";
import { WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata: Metadata = {
    title: "Page not found",
    robots: { index: false, follow: true },
};

const POPULAR_COUNTRIES = ["usa", "uk", "canada", "australia", "uae", "germany"];

const LINKS = [
    { href: "/how-it-works", label: "How shopping from India works" },
    { href: "/sourcing", label: "Sourcing agent in India" },
    { href: "/faq", label: "Frequently asked questions" },
    { href: "/glossary", label: "Shipping & sourcing glossary" },
    { href: "/prohibited-items", label: "Prohibited items" },
    { href: "/about", label: "About Ganges" },
];

export default function NotFound() {
    const countries = COUNTRIES.filter((c) => POPULAR_COUNTRIES.includes(c.slug));

    return (
        <main data-cta-location="not_found" className="min-h-screen bg-cream pt-40 pb-24 px-6">
            <div className="max-w-3xl mx-auto text-center">
                <p className="text-saffron font-bold tracking-widest uppercase text-sm mb-4">Error 404</p>
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-navy mb-6">We couldn&apos;t find that page</h1>
                <p className="text-lg text-navy/70 mb-10">
                    The link may be old or mistyped. Here are the most useful places to go next — or ask us directly on WhatsApp.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-light text-navy font-bold py-4 px-8 rounded-full transition-colors"
                    >
                        Back to home <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                    <WhatsAppButton message={WHATSAPP_MESSAGES.general} size="lg">
                        Chat on WhatsApp
                    </WhatsAppButton>
                </div>

                <nav aria-label="Helpful pages" className="grid sm:grid-cols-2 gap-8 text-left">
                    <div>
                        <h2 className="font-serif font-bold text-navy text-xl mb-4">Popular pages</h2>
                        <ul className="space-y-3">
                            {LINKS.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-navy/80 hover:text-saffron underline-offset-4 hover:underline">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif font-bold text-navy text-xl mb-4">Ship from India to</h2>
                        <ul className="space-y-3">
                            {countries.map((c) => (
                                <li key={c.slug}>
                                    <Link href={`/${c.slug}`} className="text-navy/80 hover:text-saffron underline-offset-4 hover:underline">
                                        {c.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/how-it-works#destinations" className="text-navy/80 hover:text-saffron underline-offset-4 hover:underline">
                                    All destinations
                                </Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </main>
    );
}
