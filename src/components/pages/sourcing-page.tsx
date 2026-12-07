"use client";
/* eslint-disable @next/next/no-img-element -- flags are tiny third-party PNGs requested at their rendered size */

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Boxes,
    ClipboardList,
    Factory,
    Gem,
    Hammer,
    Handshake,
    Leaf,
    MessageSquareText,
    Package,
    PackageSearch,
    Plane,
    Shirt,
    ShieldCheck,
    Sofa,
    Wrench,
} from "lucide-react";
import { COUNTRIES, flagAt } from "@/lib/country-data";
import { WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { LogoMarquee } from "@/components/logo-marquee";

const PROCESS = [
    {
        number: "01",
        title: "Share Your Requirement",
        desc: "Send us a photo, a link, a sketch or just a description on WhatsApp. Quantity, budget and target date help us move faster.",
        icon: MessageSquareText,
        color: "bg-blue-600",
    },
    {
        number: "02",
        title: "We Source & Quote",
        desc: "Our team shortlists verified makers across India, negotiates local pricing, and sends you a transparent quote with samples where needed.",
        icon: PackageSearch,
        color: "bg-purple-600",
    },
    {
        number: "03",
        title: "We Craft & Inspect",
        desc: "Production runs to your specification — material, size, finish, branding and packaging. We inspect every batch and share photos before dispatch.",
        icon: Hammer,
        color: "bg-orange-500",
    },
    {
        number: "04",
        title: "We Consolidate & Ship",
        desc: "Multiple suppliers become one consolidated shipment, with export paperwork handled and door-to-door delivery worldwide.",
        icon: Plane,
        color: "bg-green-600",
    },
];

const CATEGORIES = [
    { icon: Shirt, title: "Textiles & Apparel", desc: "Cotton, silk, khadi, block prints, ethnic wear, uniforms, private-label clothing." },
    { icon: Gem, title: "Jewellery & Accessories", desc: "Silver, kundan, imitation, beadwork and made-to-order bridal sets." },
    { icon: Sofa, title: "Home, Decor & Furniture", desc: "Carpets, brassware, marble inlay, solid-wood and wrought-iron furniture." },
    { icon: Leaf, title: "Spices, Food & Ayurveda", desc: "Spices, teas, herbal and ayurvedic products from certified suppliers." },
    { icon: Wrench, title: "Industrial & Auto Parts", desc: "Machinery spares, hardware, fittings and OEM components on drawing." },
    { icon: Boxes, title: "Bulk & Private Label", desc: "Wholesale consignments, custom packaging and your brand on the product." },
];

const ASSURANCES = [
    { icon: Handshake, title: "Local Price, Not Export Price", desc: "We buy in rupees at the same price a local buyer pays, and show you the invoice." },
    { icon: ClipboardList, title: "Sample Before Scale", desc: "Approve a sample before we commit to a full production run." },
    { icon: ShieldCheck, title: "Inspected Before Dispatch", desc: "Photo and video quality checks on every order, no exceptions." },
    { icon: Package, title: "One Consolidated Shipment", desc: "Many suppliers, one box, one tracking number, up to 80% off shipping." },
];

export default function SourcingPage() {
    return (
        <main className="min-h-screen bg-cream overflow-hidden">
            {/* 1. Hero */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 md:px-12 bg-navy text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[100px]" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.span
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/10 border border-white/20 text-saffron text-xs sm:text-sm font-semibold tracking-wide mb-6 backdrop-blur-md"
                    >
                        <Factory className="w-4 h-4" />
                        SOURCING &amp; CUSTOM MANUFACTURING
                    </motion.span>

                    <motion.h1
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight"
                    >
                        Your Trusted <br />
                        <span className="text-saffron italic">Sourcing Agent</span> from India
                    </motion.h1>

                    <motion.p
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed"
                    >
                        In addition to our proxy shopping platform, Ganges works as your sourcing
                        partner on the ground in India.{" "}
                        <strong className="text-white font-medium">
                            Whatever you want from India, we will help you source the products and
                            craft them accordingly
                        </strong>{" "}
                        — one piece or one container, standard or fully custom.
                    </motion.p>

                    <motion.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center"
                    >
                        <WhatsAppButton message={WHATSAPP_MESSAGES.sourcing} size="lg">
                            Send Your Requirement
                        </WhatsAppButton>
                        <Link
                            href="https://dashboard.ganges.world"
                            className="inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-light text-navy font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                        >
                            Get Your Free Indian Address <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>

                    <p className="text-white/40 text-sm mt-6">
                        No minimum order for most categories · Replies within a few hours, 7 days a week
                    </p>
                </div>
            </section>

            {/* 2. Two ways to buy */}
            <section className="py-20 px-4 sm:px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
                            Two Ways to Buy From India
                        </h2>
                        <p className="text-gray-500 text-lg">
                            Use the platform when the product is already online. Use us as your agent
                            when it is not.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <div className="p-8 md:p-10 rounded-3xl bg-gray-50 border border-gray-100">
                            <div className="w-14 h-14 rounded-2xl bg-navy text-white flex items-center justify-center mb-6">
                                <Package className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-navy mb-3">
                                1. Proxy Shopping
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                Get a free virtual Indian address, shop Amazon.in, Myntra, Flipkart and
                                any Indian store yourself, and we receive, store, consolidate and ship
                                your parcels worldwide.
                            </p>
                            <Link
                                href="/how-it-works"
                                className="inline-flex items-center gap-2 font-bold text-navy hover:text-saffron transition-colors"
                            >
                                See how it works <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="p-8 md:p-10 rounded-3xl bg-navy text-white relative overflow-hidden">
                            <div className="absolute -right-16 -top-16 w-56 h-56 bg-saffron/20 rounded-full blur-3xl" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-saffron text-navy flex items-center justify-center mb-6">
                                    <Factory className="w-7 h-7" />
                                </div>
                                <h3 className="text-2xl font-serif font-bold mb-3">
                                    2. Sourcing Agent Service
                                </h3>
                                <p className="text-white/70 leading-relaxed mb-6">
                                    Tell us what you need and we do the buying for you — finding the
                                    maker, negotiating, getting it custom-crafted, inspecting the goods
                                    and exporting them to your door.
                                </p>
                                <WhatsAppButton message={WHATSAPP_MESSAGES.sourcing} size="sm" variant="light">
                                    Start on WhatsApp
                                </WhatsAppButton>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Process */}
            <section className="py-20 px-4 sm:px-6 md:px-12 bg-navy/5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-4">
                            How Sourcing Works
                        </h2>
                        <span className="text-saffron font-bold tracking-widest uppercase text-sm">
                            From your message to your doorstep
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {PROCESS.map((step, i) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className={`relative p-8 rounded-3xl ${step.color} text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col`}
                            >
                                <div className="text-white/20 text-6xl font-bold absolute top-4 right-6 pointer-events-none">
                                    {step.number}
                                </div>
                                <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm mb-6 border border-white/10">
                                    <step.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl md:text-2xl font-bold mb-3">{step.title}</h3>
                                <p className="text-white/80 leading-relaxed text-sm md:text-base">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Categories */}
            <section className="py-20 px-4 sm:px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
                            What We Can Source For You
                        </h2>
                        <p className="text-gray-500 text-lg">
                            India makes almost everything. If it is not on this list, ask anyway — the
                            answer is usually yes.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {CATEGORIES.map((cat, i) => (
                            <motion.div
                                key={cat.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.5 }}
                                className="p-8 rounded-2xl bg-cream border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-saffron/10 text-saffron flex items-center justify-center mb-5 group-hover:bg-saffron group-hover:text-white transition-colors">
                                    <cat.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-navy mb-3">{cat.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{cat.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <WhatsAppButton message={WHATSAPP_MESSAGES.custom} size="lg">
                            Ask For Something Custom
                        </WhatsAppButton>
                    </div>
                </div>
            </section>

            {/* 5. Assurances */}
            <section className="py-20 px-4 sm:px-6 md:px-12 bg-navy text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
                <div className="absolute -left-32 top-1/2 w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px]" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-14">
                        <span className="text-saffron font-bold text-sm tracking-widest uppercase mb-4 block">
                            Why Trust Us With Your Order
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold">
                            A Partner on the Ground, Not a Middleman
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {ASSURANCES.map((item) => (
                            <div
                                key={item.title}
                                className="bg-white/5 border border-white/10 p-7 rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-saffron/15 text-saffron flex items-center justify-center mb-5">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Stores marquee */}
            <LogoMarquee />

            {/* 7. Shipping destinations */}
            <section className="py-20 px-4 sm:px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-navy text-center mb-10">
                        We Source and Ship Worldwide
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {COUNTRIES.map((c) => (
                            <Link
                                key={c.slug}
                                href={`/${c.slug}`}
                                className="inline-flex items-center gap-2 bg-navy/5 hover:bg-navy hover:text-white px-4 py-2 rounded-full text-sm text-navy/80 transition-colors"
                            >
                                <img src={flagAt(c.flagUrl, 40)} alt="" width={20} height={14} loading="lazy" className="w-5 h-auto rounded-sm object-cover" />
                                {c.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. Final CTA */}
            <section className="py-20 px-4 sm:px-6 bg-saffron relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-6">
                        Whatever you want from India, we will source it.
                    </h2>
                    <p className="text-navy/80 text-lg md:text-xl mb-10 font-medium">
                        Send us a photo or a description on WhatsApp and get a quote — no account
                        needed to start.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
                        <WhatsAppButton message={WHATSAPP_MESSAGES.sourcing} size="lg" variant="light">
                            Chat With a Sourcing Expert
                        </WhatsAppButton>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.bulk} size="lg" variant="light" className="bg-navy text-white hover:bg-navy-light hover:text-white">
                            Bulk / B2B Enquiry
                        </WhatsAppButton>
                    </div>
                </div>
            </section>
        </main>
    );
}
