"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Hammer, PackageSearch, ShieldCheck } from "lucide-react";
import { OFFICES_DISPLAY, SOURCING_FEE_FIRST_ORDER, SOURCING_FEE_REPEAT_ORDER, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";

/**
 * Compact "we are also your sourcing agent" band, reused on the country
 * landers and the inner pages so the offer is visible site-wide.
 */
export function SourcingBanner({ countryName }: { countryName?: string }) {
    const message = countryName
        ? WHATSAPP_MESSAGES.countrySourcing(countryName)
        : WHATSAPP_MESSAGES.sourcing;

    return (
        <section data-cta-location="sourcing_banner" className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 bg-cream">
            <div className="max-w-7xl mx-auto">
                <div className="rounded-3xl bg-white border border-navy/10 shadow-sm overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-5">
                        {/* Copy */}
                        <div className="lg:col-span-3 p-6 sm:p-10 md:p-12">
                            <span className="inline-block py-1 px-3 rounded-full bg-saffron/10 text-saffron text-xs font-bold uppercase tracking-widest mb-5 border border-saffron/20">
                                Beyond Proxy Shopping
                            </span>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-navy mb-4 leading-tight">
                                We are also your trusted{" "}
                                <span className="text-saffron">sourcing agent from India</span>
                            </h2>
                            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                                Not on any website? Not a problem. Tell us what you want
                                {countryName ? ` delivered to ${countryName}` : ""} — a fabric, a
                                machine part, a wedding order, a bulk consignment or a one-off
                                handmade piece. We find the right maker in India, get it{" "}
                                <strong className="text-navy">crafted to your specification</strong>,
                                inspect it, and ship it to you.
                            </p>

                            <ul className="grid sm:grid-cols-3 gap-4 mb-8">
                                <BannerPoint icon={<PackageSearch />} text="Product hunting and supplier vetting" />
                                <BannerPoint icon={<Hammer />} text="Custom manufacturing and private label" />
                                <BannerPoint icon={<ShieldCheck />} text="Quality checks before dispatch" />
                            </ul>

                            <p className="mb-6 rounded-2xl border border-saffron/30 bg-saffron/10 px-5 py-4 text-sm sm:text-base leading-relaxed text-navy/80">
                                <strong className="text-navy font-semibold">Our fee: {SOURCING_FEE_FIRST_ORDER}% of the product cost on your first order, {SOURCING_FEE_REPEAT_ORDER}% from your second.</strong>{" "}
                                Quotes are free. Our team works from {OFFICES_DISPLAY}.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <WhatsAppButton message={message} size="md" className="w-full sm:w-auto">
                                    Send Your Requirement
                                </WhatsAppButton>
                                <Link
                                    href="/sourcing"
                                    className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-light text-white font-bold text-sm sm:text-base py-3 px-6 rounded-full transition-all hover:-translate-y-0.5 w-full sm:w-auto"
                                >
                                    Explore Sourcing <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Visual */}
                        <div className="lg:col-span-2 relative min-h-[220px] bg-navy">
                            <Image
                                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1600&auto=format&fit=crop"
                                alt="Indian artisan crafting a product"
                                fill
                                sizes="(min-width: 1024px) 40vw, 100vw"
                                className="object-cover opacity-70"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-navy/90 via-navy/40 to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                <p className="font-serif text-xl font-bold">Made in India, made for you.</p>
                                <p className="text-white/70 text-sm mt-1">
                                    Artisans, factories and wholesale markets — all in one partner.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function BannerPoint({ icon, text }: { icon: React.ReactNode; text: string }) {
    return (
        <li className="flex items-start gap-3">
            <span className="shrink-0 p-2 bg-navy/5 text-navy rounded-lg [&>svg]:w-4 [&>svg]:h-4">
                {icon}
            </span>
            <span className="text-sm text-navy/70 leading-snug">{text}</span>
        </li>
    );
}
