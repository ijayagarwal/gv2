"use client";

import { motion } from "framer-motion";
import {
    Globe,
    Zap,
    Target,
    Users,
    Phone,
    Mail,
    Linkedin,
    Twitter,
    Instagram,
    Facebook,
    TrendingUp,
    Truck,
    Factory
} from "lucide-react";
import Image from "next/image";
import { SOCIAL_PROFILES, SUPPORT_HOURS, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SourcingBanner } from "@/components/sourcing-banner";

/** `children` is server-rendered content (company facts), placed before the contact section. */
export default function AboutPage({ children }: { children?: React.ReactNode }) {
    return (
        <main className="min-h-screen bg-white">

            {/* 1. HERO SECTION: The Mission */}
            <section data-cta-location="hero" className="relative pt-32 pb-20 px-6 md:px-12 bg-navy text-white overflow-hidden">
                <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-saffron/10 rounded-full blur-[150px] animate-pulse" />

                <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={false}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-saffron text-xs font-bold uppercase tracking-widest mb-6 border border-white/5">
                            Our Mission
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">
                            Bridging the World to the <span className="text-saffron">Soul of India</span>.
                        </h1>
                        <p className="text-xl text-white/70 leading-relaxed font-light mb-8 max-w-xl">
                            At Ganges, we believe that boundaries should never limit access to craftsmanship, heritage, or the vibrant pulse of the Indian marketplace.
                            <br /><br />
                            India is a booming economy, a land of &quot;hidden gems&quot; tucked away in local gallis and artisanal clusters. We are the bridge that connects these treasures to you.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={false}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-gradient-to-r from-saffron to-red-500 rounded-2xl blur-xl opacity-30"></div>
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                            {/* Placeholder for a high-quality team/India image */}
                            <Image
                                src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop"
                                alt="Ornate Indian palace architecture"
                                fill
                                priority
                                sizes="(min-width: 1024px) 600px, 100vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="text-2xl font-serif font-bold text-white mb-2">&quot;Hidden Gems&quot;</div>
                                <div className="text-sm text-white/70">Unlocked for the world.</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 2. WHO WE ARE: The Team */}
            <section className="py-24 px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-16 items-start">
                        <div className="md:w-1/3 sticky top-32">
                            <div className="flex items-center gap-2 text-saffron mb-4">
                                <Users className="w-5 h-5" />
                                <span className="font-bold uppercase tracking-widest text-sm">Who We Are</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">
                                Architects of <br /> Modern Trade.
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                We aren&apos;t just developers; we are builders obsessed with solving the complexities of cross-border commerce.
                            </p>
                        </div>
                        <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-navy/20 transition-all hover:bg-white hover:shadow-xl group">
                                <div className="w-12 h-12 bg-navy text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Target className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-navy mb-4">The &quot;Brain&quot; Behind Ganges</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    A collective of engineers, designers, and strategists from <span className="font-bold text-navy">India’s premier IITs</span> and prestigious universities.
                                </p>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:border-navy/20 transition-all hover:bg-white hover:shadow-xl group">
                                <div className="w-12 h-12 bg-saffron text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-navy mb-4">Global Perspective</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Our team is as diverse as the country we represent. We bring a global perspective to a domestic treasure trove.
                                </p>
                            </div>

                            <div className="bg-navy p-8 rounded-3xl border border-navy shadow-xl group md:col-span-2 relative overflow-hidden text-white">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/10 rounded-full blur-3xl"></div>
                                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold mb-4 font-serif">Founding Excellence</h3>
                                        <p className="text-white/70 leading-relaxed mb-6">
                                            Led by IIT with a &quot;build-first&quot; mindset. We are united by a singular drive: continuous innovation.
                                        </p>
                                        <div className="flex gap-4">
                                            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold border border-white/10">IIT</span>
                                            <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold border border-white/10">Tech First</span>
                                        </div>
                                    </div>
                                    <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center shrink-0 animate-pulse border border-white/10">
                                        <Zap className="w-10 h-10 text-saffron" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. WHAT WE DO: Core Pillars */}
            <section className="py-24 px-6 md:px-12 bg-[#f8f9fa] border-y border-gray-200">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-saffron font-bold text-sm tracking-widest uppercase mb-4 block">What We Do</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Your Gateway to India</h2>
                        <p className="text-gray-500 text-lg">
                            Whether you are part of the <span className="font-bold text-navy">35 million-strong Indian diaspora</span> or an international buyer seeking scale.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                            <div className="w-14 h-14 bg-navy/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-navy group-hover:text-white transition-colors">
                                <Truck className="w-6 h-6 text-navy group-hover:text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy mb-4 font-serif">Retail & Bulk</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We enable seamless purchasing from India’s domestic marketplaces for both individual consumers and B2B bulk buyers.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-saffron/5 rounded-full blur-2xl group-hover:bg-saffron/10 transition-colors"></div>
                            <div className="w-14 h-14 bg-saffron/10 rounded-full flex items-center justify-center mb-8 group-hover:bg-saffron group-hover:text-white transition-colors relative z-10">
                                <Users className="w-6 h-6 text-saffron group-hover:text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy mb-4 font-serif relative z-10">Empowering Artisans</h3>
                            <p className="text-gray-600 leading-relaxed relative z-10">
                                We provide a global stage for local artisans and small-scale manufacturers, ensuring their craft reaches every corner of the globe.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                            <div className="w-14 h-14 bg-navy/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-navy group-hover:text-white transition-colors">
                                <TrendingUp className="w-6 h-6 text-navy group-hover:text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy mb-4 font-serif">Export Catalyst</h3>
                            <p className="text-gray-600 leading-relaxed">
                                We are committed to contributing to India’s export growth by streamlining the logistics and trust barriers.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                            <div className="w-14 h-14 bg-navy/5 rounded-full flex items-center justify-center mb-8 group-hover:bg-navy group-hover:text-white transition-colors">
                                <Factory className="w-6 h-6 text-navy group-hover:text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy mb-4 font-serif">Sourcing Agent</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Beyond the proxy shopping platform, we are your trusted sourcing agent in India — whatever you want, we find it, get it crafted to your spec and ship it.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3b. SOURCING SERVICE */}
            <SourcingBanner />

            {/* 4. VISION: Interactive Section */}
            <section className="py-24 px-6 md:px-12 bg-navy text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-noise opacity-10"></div>
                <div className="absolute -left-32 top-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" />
                <div className="absolute -right-32 bottom-0 w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px]" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-saffron font-bold text-sm tracking-widest uppercase mb-4 block">Our Vision</span>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
                                Inclusive Growth for the <br /> New India.
                            </h2>
                            <p className="text-xl text-white/60 mb-8 leading-relaxed">
                                India is currently the world’s most exciting economic frontier. Our vision is to ensure that this growth is inclusive.
                            </p>
                            <blockquote className="border-l-4 border-saffron pl-6 py-2 text-xl font-serif italic text-white/90 mb-8">
                                &quot;We aren&apos;t just shipping products; we are delivering a piece of India&apos;s legacy, engineered with the precision of modern technology.&quot;
                            </blockquote>
                        </div>
                        <div className="grid gap-6">
                            {[
                                { title: "The Buyer", desc: "Authentic Indian products without the 'international markup' or logistical headaches." },
                                { title: "The Creator", desc: "Gain the international reach they deserve." },
                                { title: "The Economy", desc: "Showcase the power of Make in India to a global audience." }
                            ].map((item, i) => (
                                <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                                    <h3 className="text-lg font-bold text-saffron mb-2">{item.title}</h3>
                                    <p className="text-white/70">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {children}

            {/* 5. CONTACT & FOOTER */}
            <section id="contact" className="py-24 px-6 md:px-12 bg-white scroll-mt-32">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-gray-200">
                        {/* Abstract Decor */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/5 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-navy/5 rounded-full blur-3xl"></div>

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Get in Touch</h2>
                            <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
                                Whether you have a question about our platform, need assistance, or just want to talk trade, we are here for you.
                            </p>

                            <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16">
                                <div className="flex flex-col items-center gap-3">
                                    <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-navy mb-2">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Landline</div>
                                    <a href="tel:+9101413671932" className="text-xl font-bold text-navy hover:text-saffron transition-colors">
                                        +91 0141 3671932
                                    </a>
                                </div>

                                <div className="flex flex-col items-center gap-3">
                                    <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-navy mb-2">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Mobile</div>
                                    <a href="tel:+918209893843" className="text-xl font-bold text-navy hover:text-saffron transition-colors">
                                        +91 8209 893843
                                    </a>
                                </div>

                                <div className="flex flex-col items-center gap-3">
                                    <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-navy mb-2">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">Email</div>
                                    <a href="mailto:support@ganges.world" className="text-xl font-bold text-navy hover:text-saffron transition-colors">
                                        support@ganges.world
                                    </a>
                                </div>
                            </div>

                            {/* WhatsApp CTA */}
                            <div className="mb-16 flex flex-col items-center">
                                <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                                    <WhatsAppButton message={WHATSAPP_MESSAGES.general} size="lg">
                                        Chat with us on WhatsApp
                                    </WhatsAppButton>
                                    <WhatsAppButton message={WHATSAPP_MESSAGES.sourcing} size="lg" variant="outline">
                                        Send a Sourcing Request
                                    </WhatsAppButton>
                                </div>
                                <p className="text-gray-400 text-sm mt-4">Available {SUPPORT_HOURS}</p>
                            </div>

                            <div className="flex justify-center gap-6">
                                <a href={SOCIAL_PROFILES.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Ganges on LinkedIn" className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center hover:bg-saffron transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a href={SOCIAL_PROFILES.x} target="_blank" rel="noopener noreferrer" aria-label="Ganges on X" className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center hover:bg-saffron transition-colors">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href={SOCIAL_PROFILES.instagram} target="_blank" rel="noopener noreferrer" aria-label="Ganges on Instagram" className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center hover:bg-saffron transition-colors">
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a href={SOCIAL_PROFILES.facebook} target="_blank" rel="noopener noreferrer" aria-label="Ganges on Facebook" className="w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center hover:bg-saffron transition-colors">
                                    <Facebook className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}
