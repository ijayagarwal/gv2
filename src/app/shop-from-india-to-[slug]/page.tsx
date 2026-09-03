"use client";

import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import { COUNTRIES } from "@/lib/country-data";
import { SourcingBanner } from "@/components/sourcing-banner";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { WHATSAPP_MESSAGES } from "@/lib/site-config";
import {
    MapPin,
    ShoppingBag,
    Package,
    Plane,
    Globe,
    CreditCard,
    Clock,
    ShieldCheck,
    ArrowRight,
    AlertTriangle,
    DollarSign,
    FileText
} from "lucide-react";



export default function CountryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const country = COUNTRIES.find((c) => c.slug === slug);

    if (!country) {
        return notFound();
    }

    return (
        <main className="min-h-screen bg-cream overflow-hidden">
            {/* 1. Hero Section */}
            <section className="relative pt-32 pb-20 px-6 md:px-12 bg-navy text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px]" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center justify-center gap-6 mb-8"
                    >
                        <div className="relative group">
                            <img src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" alt="India" className="h-16 md:h-24 w-auto rounded-lg shadow-2xl rotate-[-5deg] group-hover:rotate-0 transition-transform duration-500" />
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">INDIA</div>
                        </div>
                        <ArrowRight className="w-8 h-8 text-saffron/50 animate-pulse" />
                        <div className="relative group">
                            <img src={country.flagUrl} alt={country.name} className="h-16 md:h-24 w-auto rounded-lg shadow-2xl rotate-[5deg] group-hover:rotate-0 transition-transform duration-500" />
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">{country.name.toUpperCase()}</div>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight"
                    >
                        Shop from India <br />
                        <span className="text-white/60">and Ship to</span> <span className="text-saffron">{country.name}</span>
                    </motion.h1>

                    <p className="text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed">
                        We enable the <strong>Indian diaspora</strong> and international buyers in <strong>{country.name}</strong> to purchase anything from domestic marketplaces of India.
                        <br className="hidden md:block" />
                        Shop favorites from Myntra, Amazon.in, and Flipkart—we consolidate and ship to your doorstep.
                        <br className="hidden md:block" />
                        Not sold online? We are also your <strong>trusted sourcing agent in India</strong> — we source it, craft it to your spec, and ship it.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
                        <Link href="https://dashboard.ganges.world" className="inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-light text-navy font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                            Get Your Free Indian Address <ArrowRight className="w-5 h-5" />
                        </Link>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.country(country.name)} size="lg">
                            Chat on WhatsApp
                        </WhatsAppButton>
                    </div>
                </div>
            </section>

            {/* 2. Challenges Section */}
            <section className="py-20 px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">Challenges for Shoppers in {country.name}</h2>
                        <p className="text-navy/60">Shopping from India shouldn't be hard. Here is what we solve.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ChallengeCard
                            icon={<MapPin className="text-red-500" />}
                            title="No Indian Address"
                            desc="Most Indian online stores only deliver locally. You need a local address to receive goods."
                        />
                        <ChallengeCard
                            icon={<DollarSign className="text-red-500" />}
                            title="Expensive Shipping"
                            desc="Shipping individual items directly from stores to {country.name} costs a fortune."
                        />
                        <ChallengeCard
                            icon={<FileText className="text-red-500" />}
                            title="Customs Hassle"
                            desc="Dealing with customs paperwork and clearance for every package is a nightmare."
                        />
                    </div>
                </div>
            </section>

            {/* 3. Steps Section */}
            <section className="py-20 px-6 md:px-12 bg-navy/5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy">How to Shop Your Favorites?</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StepCard number="01" title="Get Address" desc="Sign up and get your FREE virtual Indian shipping address instantly." />
                        <StepCard number="02" title="Shop Online" desc={`Shop from Amazon.in, Myntra, etc. and ship to your Ganges address.`} />
                        <StepCard number="03" title="We Receive" desc="We receive, inspect, and store your packages for up to 30 days FREE." />
                        <StepCard number="04" title="We Ship" desc={`We consolidate and ship to ${country.name} in 3-6 days.`} />
                    </div>
                </div>
            </section>

            {/* 4. Benefits Section (Reused) */}
            <section className="py-20 px-6 md:px-12 bg-white relative">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-4">Why Choose Ganges?</h2>
                    <span className="text-saffron font-bold tracking-wider uppercase">Exclusive Benefits</span>
                </div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <BenefitList />
                </div>
            </section>

            {/* 4b. Sourcing Agent Service */}
            <SourcingBanner countryName={country.name} />

            {/* 5. Stores Marquee */}
            <section className="py-12 bg-gray-50 overflow-hidden">
                <div className="max-w-7xl mx-auto text-center mb-8">
                    <h3 className="text-2xl font-bold text-navy">Shop from 1000+ Stores</h3>
                </div>
                <div className="flex justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 flex-wrap px-4">
                    {/* Placeholder Logos - In real app use actual images */}
                    <StoreLogo name="Amazon.in" />
                    <StoreLogo name="Myntra" />
                    <StoreLogo name="Flipkart" />
                    <StoreLogo name="Ajio" />
                    <StoreLogo name="Nykaa" />
                    <StoreLogo name="FabIndia" />
                </div>
            </section>

            {/* 6. Other Countries */}
            <section className="py-20 px-6 bg-navy text-white">
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-2xl font-bold mb-8 text-center">We Ship Globally</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {COUNTRIES.map((c) => (
                            <Link
                                key={c.slug}
                                href={`/shop-from-india-to-${c.slug}`}
                                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm transition-colors"
                            >
                                <img src={c.flagUrl} alt={c.name} className="w-5 h-auto rounded-sm" />
                                {c.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

        </main>
    )
}

function ChallengeCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="mb-4 [&>svg]:w-10 [&>svg]:h-10 bg-white p-3 rounded-full inline-block shadow-sm">{icon}</div>
            <h3 className="text-xl font-bold text-navy mb-2">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{desc}</p>
        </div>
    )
}

function StepCard({ number, title, desc }: { number: string, title: string, desc: string }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-navy/10 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
            <span className="text-6xl font-bold text-navy/5 absolute -right-4 -top-4 group-hover:text-saffron/10 transition-colors">{number}</span>
            <div className="relative z-10">
                <h4 className="text-xl font-bold text-navy mb-2 flex items-center gap-2">
                    <span className="text-saffron text-sm">Step {number}</span>
                    <br />
                    {title}
                </h4>
                <p className="text-gray-600 text-sm">{desc}</p>
            </div>
        </div>
    )
}

function StoreLogo({ name }: { name: string }) {
    return (
        <div className="px-6 py-3 bg-white rounded-lg border border-gray-200 font-bold text-navy/70">
            {name}
        </div>
    )
}

function BenefitList() {
    return (
        <>
            <BenefitItem icon={<ShoppingBag />} title="Consolidation" desc="Combine packages, save 80%." />
            <BenefitItem icon={<Clock />} title="30-Day Storage" desc="Store for free, shop at your pace." />
            <BenefitItem icon={<Plane />} title="Fast Shipping" desc="Global delivery in 3-6 days." />
            <BenefitItem icon={<MapPin />} title="Virtual Address" desc="Your own locker in India." />
            <BenefitItem icon={<ShieldCheck />} title="Photo Updates" desc="See items before we ship." />
            <BenefitItem icon={<DollarSign />} title="Low Rates" desc="Cheapest rates guaranteed." />
        </>
    )
}

function BenefitItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-3 bg-saffron/10 text-saffron rounded-full [&>svg]:w-6 [&>svg]:h-6">{icon}</div>
            <div>
                <h4 className="font-bold text-navy">{title}</h4>
                <p className="text-sm text-gray-500">{desc}</p>
            </div>
        </div>
    )
}
