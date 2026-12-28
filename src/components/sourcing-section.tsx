"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Factory,
    Handshake,
    Hammer,
    PackageSearch,
    ShieldCheck,
    Sparkles,
} from "lucide-react";
import { OFFICES_DISPLAY, SOURCING_FEE_FIRST_ORDER, SOURCING_FEE_REPEAT_ORDER, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";

const CAPABILITIES = [
    {
        icon: PackageSearch,
        title: "We Find It",
        desc: "Cannot find a product online? Send us a photo, a link or just a description. Our team hunts it down across India's factories, wholesale hubs and artisan clusters.",
    },
    {
        icon: Hammer,
        title: "We Craft It",
        desc: "Need it your way? We get products custom-made to your specification — your size, fabric, finish, packaging and private label.",
    },
    {
        icon: Handshake,
        title: "We Negotiate",
        desc: "You get real local prices. We vet the supplier, negotiate on your behalf and settle payments in rupees, so you never pay the export markup.",
    },
    {
        icon: ShieldCheck,
        title: "We Verify",
        desc: "Every order is inspected before it leaves India. Photos and quality checks are shared with you before we pack and dispatch.",
    },
];

export function SourcingSection() {
    return (
        <section data-cta-location="sourcing_section" className="relative py-16 sm:py-20 md:py-24 bg-white overflow-hidden">
            {/* Soft decor */}
            <div className="absolute -top-24 -left-24 w-[400px] h-[400px] bg-saffron/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[380px] h-[380px] bg-navy/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-saffron/10 border border-saffron/30 text-saffron text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
                        <Sparkles className="w-4 h-4" />
                        More Than Proxy Shopping
                    </span>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-navy mb-5 leading-tight">
                        Your Trusted <span className="text-saffron italic">Sourcing Agent</span> in India
                    </h2>

                    <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                        In addition to our proxy shopping platform, Ganges acts as your sourcing
                        partner on the ground.{" "}
                        <strong className="text-navy font-semibold">
                            Whatever you want from India, we will help you source it — and get it
                            crafted exactly the way you want.
                        </strong>{" "}
                        From a single handmade piece to a full container load, we are your team in India.
                    </p>
                </motion.div>

                {/* Capability grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-12 md:mb-16">
                    {CAPABILITIES.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group p-6 sm:p-7 rounded-2xl bg-cream border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center mb-5 group-hover:bg-saffron group-hover:text-navy transition-colors">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-navy mb-3">{item.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA band */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl bg-navy text-white p-6 sm:p-10 md:p-12"
                >
                    <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
                    <div className="absolute -right-20 -top-20 w-72 h-72 bg-saffron/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-2 text-saffron mb-4">
                                <Factory className="w-5 h-5" />
                                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest">
                                    Sourcing &amp; Custom Manufacturing
                                </span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-4 leading-tight">
                                Tell us what you need. We will source it from India.
                            </h3>
                            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                                Textiles, jewellery, handicrafts, furniture, spices, machinery parts,
                                packaging, private-label goods — if it is made in India, we can find it,
                                get it crafted to your spec, inspect it and ship it to your door.
                            </p>
                            <p className="mt-4 text-white/80 text-sm sm:text-base leading-relaxed">
                                <strong className="text-saffron font-semibold">Our fee: {SOURCING_FEE_FIRST_ORDER}% of the product cost on your first order, {SOURCING_FEE_REPEAT_ORDER}% from your second.</strong>{" "}
                                Quotes are free. Our team works from {OFFICES_DISPLAY}.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0">
                            <WhatsAppButton
                                message={WHATSAPP_MESSAGES.sourcing}
                                size="lg"
                                className="w-full sm:w-auto whitespace-nowrap"
                            >
                                Send Your Requirement
                            </WhatsAppButton>
                            <Link
                                href="/sourcing"
                                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-base py-4 px-8 rounded-full transition-all hover:-translate-y-0.5 w-full sm:w-auto whitespace-nowrap"
                            >
                                How Sourcing Works <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
