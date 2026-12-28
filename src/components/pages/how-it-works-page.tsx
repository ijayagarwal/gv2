"use client";
/* eslint-disable @next/next/no-img-element -- flags are tiny third-party PNGs requested at their rendered size */

import Link from "next/link";
import { motion } from "framer-motion";
import {
    MapPin,
    ShoppingBag,
    Package,
    Plane,
    Globe,
    CreditCard,
    Clock,
    ShieldCheck,
    ArrowRight
} from "lucide-react";
import { COUNTRIES, INDIA_FLAG_URL, flagAt } from "@/lib/country-data";
import { DELIVERY_TIME, SUPPORT_HOURS, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SourcingBanner } from "@/components/sourcing-banner";

/** `children` is server-rendered explainer/FAQ content, placed before the closing CTA. */
export default function HowItWorksPage({ children }: { children?: React.ReactNode }) {
    return (
        <main className="min-h-screen bg-cream overflow-hidden">
            {/* 1. Hero Section */}
            <section data-cta-location="hero" className="relative pt-32 pb-20 px-6 md:px-12 bg-navy text-white overflow-hidden">
                {/* Background Noise & Gradients */}
                <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[100px]" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.span
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-saffron text-sm font-semibold tracking-wide mb-6 backdrop-blur-md"
                    >
                        SIMPLE 4-STEP PROCESS
                    </motion.span>

                    <motion.h1
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight flex flex-col items-center gap-4"
                    >
                        <span>Your Gateway to</span>
                        <div className="flex items-center gap-4">
                            <img
                                src={flagAt(INDIA_FLAG_URL, 160)}
                                alt="Flag of India"
                                width={120}
                                height={80}
                                className="h-12 md:h-20 w-auto rounded shadow-lg"
                            />
                            <span className="text-white">
                                Indian Shopping
                            </span>
                        </div>
                    </motion.h1>

                    <motion.p
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        Shop from any Indian store. We receive, consolidate, and ship it to your global doorstep. It&apos;s that simple.
                    </motion.p>

                    <motion.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center"
                    >
                        <Link href="https://dashboard.ganges.world" className="inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-light text-navy font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                            Get Your Free Address <ArrowRight className="w-5 h-5" />
                        </Link>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.howItWorks} size="lg">
                            Chat on WhatsApp
                        </WhatsAppButton>
                    </motion.div>
                </div>
            </section>

            {/* 2. The 4 Steps Process */}
            <section aria-labelledby="four-steps-heading" className="py-24 px-6 md:px-12 relative">
                <div className="max-w-7xl mx-auto">
                    <h2 id="four-steps-heading" className="sr-only">
                        Shop from India in four steps
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Step 1 */}
                        <StepCard
                            number="01"
                            title="Sign Up"
                            description="Create a free account and instantly get your own unique Indian virtual address."
                            icon={<MapPin className="w-8 h-8 text-white" />}
                            color="bg-blue-600"
                            delay={0.1}
                        />

                        {/* Step 2 */}
                        <StepCard
                            number="02"
                            title="Shop"
                            description="Shop from Myntra, Amazon.in, Flipkart, or any Indian store. Use your Ganges address at checkout."
                            icon={<ShoppingBag className="w-8 h-8 text-white" />}
                            color="bg-purple-600"
                            delay={0.2}
                        />

                        {/* Step 3 */}
                        <StepCard
                            number="03"
                            title="Store & Consolidate"
                            description="We receive your packages, inspect them, and combine multiple boxes into one, so you pay for one shipment."
                            icon={<Package className="w-8 h-8 text-white" />}
                            color="bg-orange-500"
                            delay={0.3}
                        />

                        {/* Step 4 */}
                        <StepCard
                            number="04"
                            title="Ship Global"
                            description={`Choose your carrier and we ship your consolidated parcel to your doorstep in ${DELIVERY_TIME}.`}
                            icon={<Plane className="w-8 h-8 text-white" />}
                            color="bg-green-600"
                            delay={0.4}
                        />
                    </div>
                </div>
            </section>

            {/* 3. Why Choose Ganges (Exclusive Benefits) */}
            <section className="py-20 px-6 md:px-12 bg-white relative">
                <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-4">Why Global Shoppers Choose Us</h2>
                        <p className="text-navy/60 text-lg max-w-3xl mx-auto">
                            More than just shipping. We are your India enablers to purchase anything from domestic marketplaces of India.
                            <br />
                            <span className="text-saffron font-bold text-base mt-2 block uppercase tracking-wider">Exclusive Benefits Provided by Ganges</span>
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* 1. Virtual Address */}
                        <BenefitCard
                            icon={<MapPin className="text-saffron" />}
                            title="Virtual Indian Address"
                            desc="Register with us & get a Free Indian Virtual Address with a unique locker number."
                            delay={0.1}
                        />

                        {/* 2. Free Storage */}
                        <BenefitCard
                            icon={<Package className="text-blue-500" />}
                            title="20-Day Free Storage"
                            desc="Shop as much as you want from India; we'll store them in your locker for FREE for 20 days!"
                            delay={0.2}
                        />

                        {/* 3. Consolidation */}
                        <BenefitCard
                            icon={<ShoppingBag className="text-purple-500" />}
                            title="Consolidation"
                            desc="Combine your packages from multiple stores into one shipment with one tracking number."
                            delay={0.3}
                        />

                        {/* 4. Re-Packaging */}
                        <BenefitCard
                            icon={<Package className="text-orange-500" />}
                            title="Re-Packaging Service"
                            desc="We’ll repack your items to remove empty space, which can lower your shipping cost."
                            delay={0.4}
                        />

                        {/* 5. Affordable Rates */}
                        <BenefitCard
                            icon={<CreditCard className="text-green-600" />}
                            title="Choice of Carriers"
                            desc="Choose the carrier that suits your budget and your delivery date."
                            delay={0.5}
                        />

                        {/* 6. Photo Updates */}
                        <BenefitCard
                            icon={<ShieldCheck className="text-teal-500" />}
                            title="Photo Updates"
                            desc="We take a photo of each individual item on request so that you can see it before getting it delivered to you."
                            delay={0.6}
                        />

                        {/* 7. Door to Door */}
                        <BenefitCard
                            icon={<Globe className="text-indigo-500" />}
                            title="Door to Door Delivery"
                            desc={`Reliable, cost effective and hassle free door to door service. Worldwide delivery in ${DELIVERY_TIME}.`}
                            delay={0.7}
                        />

                        {/* 8. Online Support */}
                        <BenefitCard
                            icon={<Clock className="text-rose-500" />}
                            title="Online Support"
                            desc={`Ganges helps you with shopping, shipping, packaging & more. Support: ${SUPPORT_HOURS}.`}
                            delay={0.8}
                        />

                        {/* 9. Country Discounts */}
                        <BenefitCard
                            icon={<Plane className="text-sky-500" />}
                            title="Country Discounts"
                            desc="Special Country Discounts + Seasonal Offers + 5% Extra Discount* on select shipments."
                            delay={0.9}
                        />
                    </div>
                </div>
            </section>

            {/* 4b. Sourcing Agent Service */}
            <SourcingBanner />

            {/* 5. Global Shipping Grid */}
            <section id="destinations" className="py-20 px-6 bg-navy text-white scroll-mt-32">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-serif font-bold text-center mb-10">International Online Shopping from India</h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {COUNTRIES.map((country) => (
                            <Link
                                key={country.slug}
                                href={`/${country.slug}`}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors group"
                            >
                                <img
                                    src={flagAt(country.flagUrl, 40)}
                                    alt=""
                                    width={24}
                                    height={16}
                                    loading="lazy"
                                    className="w-6 h-auto rounded-sm opacity-80 group-hover:opacity-100 shadow-sm object-cover"
                                />
                                <span className="text-sm font-medium text-white/80 group-hover:text-white truncate">Ship to {country.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {children}

            {/* 6. CTA Footer Banner */}
            <section data-cta-location="final_cta" className="py-20 px-6 bg-saffron relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-6">Ready to unbox India?</h2>
                    <p className="text-navy/80 text-xl mb-10 font-medium">Join thousands of global shoppers getting their favorite Indian brands delivered.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
                        <Link href="https://dashboard.ganges.world" className="inline-flex items-center justify-center bg-navy text-white font-bold text-lg py-4 px-10 rounded-full shadow-2xl hover:scale-105 hover:shadow-navy/20 transition-all">
                            Get Started for Free
                        </Link>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.howItWorks} size="lg" variant="light">
                            Talk to Us on WhatsApp
                        </WhatsAppButton>
                    </div>
                </div>
            </section>
        </main>
    );
}

function StepCard({ number, title, description, icon, color, delay }: { number: string, title: string, description: string, icon: React.ReactNode, color: string, delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className={`relative p-8 rounded-3xl ${color} text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col`}
        >
            <div className="text-white/20 text-6xl font-bold absolute top-4 right-6 pointer-events-none">
                {number}
            </div>
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm mb-6 border border-white/10">
                {icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{title}</h3>
            <p className="text-white/80 leading-relaxed text-sm md:text-base">{description}</p>
        </motion.div>
    )
}

function BenefitCard({ icon, title, desc, delay = 0 }: { icon: React.ReactNode, title: string, desc: string, delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
        >
            <div className="mb-4 [&>svg]:w-10 [&>svg]:h-10 p-4 bg-gray-50 rounded-full group-hover:bg-navy/5 transition-colors">{icon}</div>
            <h3 className="font-bold text-navy text-xl mb-3">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
        </motion.div>
    )
}
