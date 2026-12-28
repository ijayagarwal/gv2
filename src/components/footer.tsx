/* eslint-disable @next/next/no-img-element -- logo and partner badge are small fixed-size images */
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { PageWhatsAppLink } from "@/components/page-whatsapp-link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { COUNTRIES } from "@/lib/country-data";
import {
    HAAT_URL,
    SOCIAL_PROFILES,
    SUPPORT_EMAIL,
    SUPPORT_HOURS,
    WHATSAPP_DISPLAY,
} from "@/lib/site-config";

/** Destinations linked from every page (the full list lives on /how-it-works#destinations). */
const FOOTER_COUNTRIES = ["usa", "uk", "canada", "australia", "uae", "germany", "singapore", "saudi-arabia"];

export function Footer() {
    const countries = FOOTER_COUNTRIES.map((slug) => COUNTRIES.find((c) => c.slug === slug)).filter(
        (c): c is (typeof COUNTRIES)[number] => Boolean(c),
    );

    return (
        <footer data-cta-location="footer" className="bg-[#0f172a] text-white/80 pt-14 sm:pt-16 md:pt-20 pb-8 md:pb-10 border-t border-white/5 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">

                {/* Top Section: Brand & Newsletter */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8 mb-10 sm:mb-12 md:mb-16 pb-8 sm:pb-10 md:pb-12 border-b border-white/5">
                    <div className="max-w-md">
                        <Link href="/" className="flex items-center gap-3 mb-4 group" aria-label="Ganges home">
                            <div className="relative w-10 h-10 overflow-hidden rounded-full border border-white/10 bg-white p-1">
                                <img
                                    src="/images/Ganges_logo.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    loading="lazy"
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform"
                                />
                            </div>
                            <span className="text-2xl font-serif font-bold tracking-tight text-white">Ganges</span>
                        </Link>
                        <p className="text-base sm:text-lg text-white/60 leading-relaxed">
                            Bridging the gap between India&apos;s finest marketplaces and the global diaspora. We consolidate, store, and ship your joy — and we source and craft anything you need from India.
                        </p>
                    </div>

                    <div className="w-full lg:w-auto">
                        <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Stay Connected</h2>

                        {/* Primary WhatsApp CTA — reachable from the footer of every page */}
                        <PageWhatsAppLink
                            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all hover:-translate-y-0.5 mb-5"
                        >
                            <WhatsAppIcon className="w-5 h-5" />
                            <span>Chat on WhatsApp</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </PageWhatsAppLink>

                        <div className="flex gap-3 sm:gap-4">
                            <PageWhatsAppLink aria-label="WhatsApp" title="WhatsApp" className={SOCIAL_ICON}>
                                <WhatsAppIcon className="w-5 h-5" />
                            </PageWhatsAppLink>
                            <SocialIcon href={SOCIAL_PROFILES.instagram} label="Ganges on Instagram" icon={<Instagram className="w-5 h-5" />} />
                            <SocialIcon href={SOCIAL_PROFILES.linkedin} label="Ganges on LinkedIn" icon={<Linkedin className="w-5 h-5" />} />
                            <SocialIcon href={SOCIAL_PROFILES.x} label="Ganges on X" icon={<Twitter className="w-5 h-5" />} />
                            <SocialIcon href={SOCIAL_PROFILES.facebook} label="Ganges on Facebook" icon={<Facebook className="w-5 h-5" />} />
                        </div>
                    </div>
                </div>

                {/* Middle Section: Links Grid */}
                <nav aria-label="Footer" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-10 md:gap-12 mb-12 sm:mb-16 md:mb-20">

                    {/* Platform */}
                    <div>
                        <h2 className="text-white font-serif font-bold text-base sm:text-lg mb-4 sm:mb-6">Platform</h2>
                        <ul className="space-y-4">
                            <FooterLink href="/">Home</FooterLink>
                            <FooterLink href="/how-it-works">How It Works</FooterLink>
                            <FooterLink href="/sourcing">Sourcing Agent in India</FooterLink>
                            <li>
                                <a href={HAAT_URL} className="text-white/60 hover:text-saffron transition-colors hover:translate-x-1 inline-block duration-200">
                                    Ganges Haat Marketplace
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Ship to */}
                    <div>
                        <h2 className="text-white font-serif font-bold text-base sm:text-lg mb-4 sm:mb-6">Ship from India to</h2>
                        <ul className="space-y-4">
                            {countries.map((c) => (
                                <FooterLink key={c.slug} href={`/${c.slug}`}>{c.name}</FooterLink>
                            ))}
                            <FooterLink href="/how-it-works#destinations">All destinations</FooterLink>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h2 className="text-white font-serif font-bold text-base sm:text-lg mb-4 sm:mb-6">Company</h2>
                        <ul className="space-y-4">
                            <FooterLink href="/about">About Us</FooterLink>
                            <FooterLink href="/blog">Blog &amp; Guides</FooterLink>
                            <FooterLink href="/faq">FAQ</FooterLink>
                            <FooterLink href="/glossary">Shipping Glossary</FooterLink>
                            <FooterLink href="/newsroom">Newsroom</FooterLink>
                            <FooterLink href="/about#contact">Contact</FooterLink>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h2 className="text-white font-serif font-bold text-base sm:text-lg mb-4 sm:mb-6">Legal</h2>
                        <ul className="space-y-4">
                            <FooterLink href="/privacy">Privacy Policy</FooterLink>
                            <FooterLink href="/terms">Terms of Service</FooterLink>
                            <FooterLink href="/refund">Refund Policy</FooterLink>
                            <FooterLink href="/prohibited-items">Prohibited Items</FooterLink>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h2 className="text-white font-serif font-bold text-base sm:text-lg mb-4 sm:mb-6">Contact</h2>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-3">
                                <WhatsAppIcon className="w-5 h-5 text-[#25D366] mt-1 shrink-0" />
                                <span>
                                    <PageWhatsAppLink className="hover:text-white transition-colors">
                                        WhatsApp {WHATSAPP_DISPLAY}
                                    </PageWhatsAppLink>
                                    <span className="block text-sm text-white/60">{SUPPORT_HOURS}</span>
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-saffron mt-1 shrink-0" aria-hidden="true" />
                                <a href="tel:+918209893843" className="hover:text-white transition-colors">
                                    {WHATSAPP_DISPLAY}
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-saffron mt-1 shrink-0" aria-hidden="true" />
                                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white transition-colors break-all">{SUPPORT_EMAIL}</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-saffron mt-1 shrink-0" aria-hidden="true" />
                                <address className="not-italic text-white/60">
                                    Jaipur &amp; Delhi, India<br />
                                    (Global Operations)
                                </address>
                            </li>
                        </ul>
                    </div>
                </nav>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white/5 rounded-2xl p-4 sm:p-6 border border-white/5 gap-4 sm:gap-6 md:gap-4">
                    <p className="text-xs sm:text-sm text-white/60 font-medium text-center md:text-left">
                        © {new Date().getFullYear()} Ganges. All rights reserved.
                    </p>
                    <a href="https://elevenlabs.io/startup-grants" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity">
                        <img
                            src="https://eleven-public-cdn.elevenlabs.io/payloadcms/cy7rxce8uki-IIElevenLabsGrants%201.webp"
                            alt="ElevenLabs Grants"
                            width={250}
                            height={60}
                            loading="lazy"
                            className="w-[160px] sm:w-[200px] md:w-[250px] h-auto"
                        />
                    </a>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <li>
            <Link href={href} className="text-white/60 hover:text-saffron transition-colors hover:translate-x-1 inline-block duration-200">
                {children}
            </Link>
        </li>
    );
}

const SOCIAL_ICON =
    "w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-white/5 text-white/60 hover:bg-saffron hover:text-navy transition-all duration-300 hover:-translate-y-1";

function SocialIcon({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={SOCIAL_ICON}
        >
            {icon}
        </a>
    );
}
