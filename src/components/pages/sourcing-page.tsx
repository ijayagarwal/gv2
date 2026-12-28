"use client";
/* eslint-disable @next/next/no-img-element -- flags are tiny third-party PNGs requested at their rendered size */

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowRight,
    BadgeCheck,
    BadgeIndianRupee,
    Boxes,
    Building2,
    Camera,
    Check,
    ClipboardCheck,
    CreditCard,
    Factory,
    Gem,
    Handshake,
    Leaf,
    MessageSquareText,
    Package,
    PackageCheck,
    PackageSearch,
    Plane,
    Plus,
    ReceiptText,
    Shirt,
    ShieldCheck,
    Sofa,
    Truck,
    Wrench,
} from "lucide-react";
import { COUNTRIES, flagAt } from "@/lib/country-data";
import {
    SOURCING_FEE_FIRST_ORDER as FEE_FIRST,
    SOURCING_FEE_REPEAT_ORDER as FEE_REPEAT,
    SUPPORT_HOURS,
    WHATSAPP_MESSAGES,
} from "@/lib/site-config";
import { EnquiryForm } from "@/components/enquiry-form";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { LogoMarquee } from "@/components/logo-marquee";
import {
    SOURCING_ASSURANCES,
    SOURCING_BILLED_SEPARATELY,
    SOURCING_CATEGORIES,
    SOURCING_FEE_COVERS,
    SOURCING_FEE_EXAMPLE,
    SOURCING_QUOTE_NOTE,
    SOURCING_STEPS,
    SOURCING_SERVICES,
} from "@/content/sourcing";

const PROCESS = SOURCING_STEPS.map((step, i) => ({
    ...step,
    icon: [MessageSquareText, ReceiptText, CreditCard, Plane][i],
    color: ["bg-blue-600", "bg-purple-600", "bg-orange-500", "bg-green-600"][i],
}));

const SERVICES = SOURCING_SERVICES.map((item, i) => ({
    ...item,
    icon: [PackageSearch, Handshake, ShieldCheck, Truck][i],
}));

const CATEGORIES = SOURCING_CATEGORIES.map((cat, i) => ({
    ...cat,
    icon: [Shirt, Gem, Sofa, Leaf, Wrench, Boxes][i],
}));

const ASSURANCES = SOURCING_ASSURANCES.map((item, i) => ({
    ...item,
    icon: [BadgeIndianRupee, ClipboardCheck, Camera, PackageCheck][i],
}));

/** For "#section" links: smooth-scroll there (instant if the visitor prefers less motion) and focus its "#section-heading". */
function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = e.currentTarget.hash.slice(1);
    const section = document.getElementById(id);
    if (!section) return;
    e.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // "instant", not "auto": <html> has scroll-smooth, which "auto" would inherit.
    section.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
    window.history.pushState(null, "", `#${id}`);
    document.getElementById(`${id}-heading`)?.focus({ preventScroll: true });
}

/** Splits "₹15,000 (15%)" so the percentage can drop to its own line on narrow screens. */
function FeeCell({ value }: { value: string }) {
    const [amount, percent] = value.split(" (");
    return (
        <>
            {amount}
            {percent && <span className="block sm:inline font-normal text-navy/70"> ({percent}</span>}
        </>
    );
}

/**
 * `children` is server-rendered explainer/FAQ content, placed before the closing CTA.
 * `enquiryForm` shows the form; it stays off until email delivery is set up.
 */
export default function SourcingPage({ children, enquiryForm = false }: { children?: React.ReactNode; enquiryForm?: boolean }) {
    const [, ...exampleHeaders] = SOURCING_FEE_EXAMPLE.columns;
    const lastExampleRow = SOURCING_FEE_EXAMPLE.rows.length - 1;

    return (
        <main className="min-h-screen bg-cream overflow-hidden">
            {/* 1. Hero */}
            <section data-cta-location="hero" className="relative pt-32 pb-20 px-4 sm:px-6 md:px-12 bg-navy text-white overflow-hidden">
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
                        className="text-lg md:text-xl text-white/75 max-w-3xl mx-auto mb-6 leading-relaxed"
                    >
                        Tell us what you need. Our experts in India find the right vendor, negotiate the best
                        price they can, check the goods and deliver them to your door.
                    </motion.p>

                    <motion.p
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 max-w-3xl rounded-2xl bg-white/10 border border-white/15 px-5 py-3 mb-8 text-base md:text-lg text-white backdrop-blur-sm"
                    >
                        <BadgeIndianRupee className="w-5 h-5 text-saffron shrink-0" aria-hidden="true" />
                        <span>
                            <strong className="text-saffron">{FEE_FIRST}% sourcing fee</strong> on your first order.
                        </span>
                        <span>
                            <strong className="text-saffron">{FEE_REPEAT}%</strong> from your second order onwards.
                        </span>
                        <a
                            href="#fees"
                            onClick={scrollToSection}
                            className="inline-flex items-center gap-1 rounded font-semibold text-saffron underline underline-offset-4 decoration-saffron/50 hover:decoration-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                        >
                            See our fees <ArrowDown className="w-4 h-4" aria-hidden="true" />
                        </a>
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

                    {enquiryForm && (
                        <p className="mt-6">
                            <a
                                href="#enquiry"
                                onClick={scrollToSection}
                                className="inline-flex items-center gap-1 rounded font-semibold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                            >
                                Prefer email? Fill in a short form <ArrowDown className="w-4 h-4" aria-hidden="true" />
                            </a>
                        </p>
                    )}

                    <p className="text-white/60 text-sm mt-6">
                        Free quote · No minimum order for most categories · Support {SUPPORT_HOURS}
                    </p>
                </div>
            </section>

            {/* 2. What we do for you (with the trust points merged in) */}
            <section aria-labelledby="what-we-do-heading" className="py-20 px-4 sm:px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2
                        id="what-we-do-heading"
                        className="text-3xl md:text-4xl font-serif font-bold text-navy text-center mb-12"
                    >
                        What We Do For You
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                        {SERVICES.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.5 }}
                                className="group p-6 sm:p-7 rounded-2xl bg-cream border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center mb-5 group-hover:bg-saffron group-hover:text-navy transition-colors">
                                    <item.icon className="w-6 h-6" aria-hidden="true" />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-navy mb-3">{item.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="relative mt-8 overflow-hidden rounded-3xl bg-navy text-white p-6 sm:p-8 md:p-10">
                        <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
                        <div className="absolute -right-24 -top-24 w-72 h-72 bg-saffron/15 rounded-full blur-3xl pointer-events-none" />
                        <div className="relative">
                            <span className="text-saffron font-bold text-xs sm:text-sm tracking-widest uppercase block mb-2">
                                Why Trust Us With Your Order
                            </span>
                            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-8">
                                A Partner on the Ground, Not a Middleman
                            </h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {ASSURANCES.map((item) => (
                                    <li key={item.title} className="flex gap-4 lg:flex-col lg:gap-3">
                                        <span className="w-11 h-11 shrink-0 rounded-full bg-saffron/15 text-saffron flex items-center justify-center">
                                            <item.icon className="w-5 h-5" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="font-bold">{item.title}</p>
                                            <p className="mt-1 text-white/70 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Fees */}
            <section id="fees" aria-labelledby="fees-heading" className="scroll-mt-32 py-20 px-4 sm:px-6 md:px-12 bg-navy/5">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2
                            id="fees-heading"
                            tabIndex={-1}
                            className="text-3xl md:text-5xl font-serif font-bold text-navy mb-4 focus:outline-none"
                        >
                            Simple, Clear Fees
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Our fee is a percentage of the product cost. You see it in your quote before you pay
                            anything.
                        </p>
                    </div>

                    {/* Pricing cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <div className="rounded-3xl bg-white border border-navy/10 p-8 md:p-10 shadow-sm">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-navy/70">First order</h3>
                            <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                                <span className="font-serif text-6xl md:text-7xl font-bold text-navy">{FEE_FIRST}%</span>
                                <span className="text-lg font-medium text-navy/70">of product cost</span>
                            </p>
                            <p className="mt-4 text-navy/70">For your first sourcing order with Ganges.</p>
                        </div>

                        <div className="relative rounded-3xl bg-navy text-white p-8 md:p-10 shadow-xl ring-2 ring-saffron">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-white/75">Second order onwards</h3>
                            <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-saffron px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy shadow-md">
                                <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                                Returning customers
                            </span>
                            <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                                <span className="font-serif text-6xl md:text-7xl font-bold text-saffron">{FEE_REPEAT}%</span>
                                <span className="text-lg font-medium text-white/75">of product cost</span>
                            </p>
                            <p className="mt-4 text-white/75">
                                Applied automatically to your second order and every order after it.
                            </p>
                        </div>
                    </div>

                    {/* What the fee covers / what is billed separately */}
                    <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <div className="rounded-3xl bg-white border border-navy/10 p-7 md:p-8">
                            <h3 className="font-serif text-xl md:text-2xl font-bold text-navy">Your fee covers</h3>
                            <ul className="mt-5 space-y-3">
                                {SOURCING_FEE_COVERS.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-navy/80">
                                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-600/10">
                                            <Check className="h-3.5 w-3.5 text-green-700" aria-hidden="true" />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-3xl bg-white border border-navy/10 p-7 md:p-8">
                            <h3 className="font-serif text-xl md:text-2xl font-bold text-navy">Billed separately</h3>
                            <ul className="mt-5 space-y-3">
                                {SOURCING_BILLED_SEPARATELY.map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-navy/80">
                                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy/10">
                                            <Plus className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Worked example */}
                    <div className="mt-6 md:mt-8 overflow-hidden rounded-3xl border border-navy/10 bg-white">
                        <table className="w-full text-left text-sm sm:text-base">
                            <caption className="px-4 sm:px-8 pt-6 pb-4 text-left font-serif text-lg md:text-xl font-bold text-navy">
                                {SOURCING_FEE_EXAMPLE.caption}
                            </caption>
                            <thead>
                                <tr className="bg-navy text-white">
                                    <th scope="col" className="px-4 sm:px-8 py-3 font-semibold">
                                        <span className="sr-only">Cost</span>
                                    </th>
                                    {exampleHeaders.map((h) => (
                                        <th key={h} scope="col" className="px-3 sm:px-8 py-3 font-semibold text-right">
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {SOURCING_FEE_EXAMPLE.rows.map(([label, ...cells], i) => (
                                    <tr
                                        key={label}
                                        className={
                                            i === lastExampleRow
                                                ? "border-t border-navy/10 bg-saffron/10 font-bold text-navy"
                                                : "border-t border-navy/10 text-navy/80"
                                        }
                                    >
                                        <th scope="row" className="px-4 sm:px-8 py-4 font-semibold text-navy align-top">
                                            {label}
                                        </th>
                                        {cells.map((cell, j) => (
                                            <td key={j} className="px-3 sm:px-8 py-4 text-right align-top tabular-nums">
                                                <FeeCell value={cell} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-3 rounded-2xl border border-green-600/20 bg-white px-5 py-4 text-center font-semibold text-navy">
                        <BadgeCheck className="w-5 h-5 shrink-0 text-green-700" aria-hidden="true" />
                        {SOURCING_QUOTE_NOTE}
                    </p>
                </div>
            </section>

            {/* 4. Process */}
            <section className="py-20 px-4 sm:px-6 md:px-12 bg-white">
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

            {/* 4b. Enquiry form, beside WhatsApp */}
            {enquiryForm && (
                <section
                    id="enquiry"
                    aria-labelledby="enquiry-heading"
                    className="scroll-mt-28 py-20 px-4 sm:px-6 md:px-12 bg-cream border-t border-navy/10"
                >
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
                        <div className="lg:col-span-2 lg:pt-6">
                            <h2
                                id="enquiry-heading"
                                tabIndex={-1}
                                className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4 outline-none"
                            >
                                Tell Us What You Need
                            </h2>
                            <p className="text-navy/75 text-lg leading-relaxed">
                                Fill in this short form and we will reply by email with questions or a quote. The quote is
                                free.
                            </p>
                            <div className="mt-8 rounded-2xl border border-navy/10 bg-white p-6">
                                <h3 className="font-bold text-navy">Prefer WhatsApp?</h3>
                                <p className="mt-1.5 mb-5 text-sm text-navy/75">
                                    Send a photo or a link and chat with our team. {SUPPORT_HOURS}.
                                </p>
                                <WhatsAppButton message={WHATSAPP_MESSAGES.sourcing} className="w-full sm:w-auto">
                                    Send Your Requirement
                                </WhatsAppButton>
                            </div>
                        </div>
                        <div className="lg:col-span-3">
                            <EnquiryForm />
                        </div>
                    </div>
                </section>
            )}

            {/* 5. Buying for a business */}
            <section
                data-cta-location="business"
                aria-labelledby="business-heading"
                className="relative py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-navy text-white overflow-hidden"
            >
                <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
                <div className="absolute -left-32 top-1/2 w-[500px] h-[500px] bg-saffron/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                    <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 max-w-3xl">
                        <div className="w-14 h-14 shrink-0 rounded-2xl bg-saffron text-navy flex items-center justify-center">
                            <Building2 className="w-7 h-7" aria-hidden="true" />
                        </div>
                        <div>
                            <h2 id="business-heading" className="text-3xl md:text-4xl font-serif font-bold mb-4">
                                Buying for a Business?
                            </h2>
                            <p className="text-white/75 text-base md:text-lg leading-relaxed">
                                Need stock for your shop, brand or company? Tell us the product, quantity and target
                                price. We shortlist suitable vendors, negotiate bulk rates, arrange samples and manage
                                the order through to delivery.{" "}
                                <strong className="text-white font-semibold">
                                    The same fee applies: {FEE_FIRST}% on your first order, then {FEE_REPEAT}%.
                                </strong>
                            </p>
                        </div>
                    </div>
                    <WhatsAppButton
                        message={WHATSAPP_MESSAGES.bulk}
                        size="lg"
                        className="w-full sm:w-auto shrink-0 whitespace-nowrap"
                    >
                        Bulk / B2B Enquiry
                    </WhatsAppButton>
                </div>
            </section>

            {/* 6. Two ways to buy */}
            <section data-cta-location="two_ways_to_buy" className="py-20 px-4 sm:px-6 md:px-12 bg-white">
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

            {/* 7. Categories */}
            <section data-cta-location="categories" className="py-20 px-4 sm:px-6 md:px-12 bg-navy/5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
                            What We Can Source For You
                        </h2>
                        <p className="text-gray-600 text-lg">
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
                                className="p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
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

            {/* 8. Stores marquee */}
            <LogoMarquee />

            {/* 9. Shipping destinations */}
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

            {children}

            {/* 10. Final CTA */}
            <section data-cta-location="final_cta" className="py-20 px-4 sm:px-6 bg-saffron relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-6">
                        Whatever you want from India, we will source it.
                    </h2>
                    <p className="text-navy/80 text-lg md:text-xl mb-10 font-medium">
                        Send us a photo or a description on WhatsApp and get a free quote — no account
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
