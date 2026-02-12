"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#0f172a] text-white/80 pt-20 pb-10 border-t border-white/5 font-sans">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Top Section: Brand & Newsletter */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-16 pb-12 border-b border-white/5">
                    <div className="max-w-md">
                        <Link href="/" className="flex items-center gap-3 mb-4 group">
                            <div className="relative w-10 h-10 overflow-hidden rounded-full border border-white/10 bg-white p-1">
                                <img
                                    src="/images/Ganges_logo.png"
                                    alt="Ganges Logo"
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform"
                                />
                            </div>
                            <span className="text-2xl font-serif font-bold tracking-tight text-white">Ganges</span>
                        </Link>
                        <p className="text-lg text-white/60 leading-relaxed">
                            Bridging the gap between India's finest marketplaces and the global diaspora. We consolidate, store, and ship your joy.
                        </p>
                    </div>

                    <div className="w-full lg:w-auto">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Stay Connected</h4>
                        <div className="flex gap-4">
                            <SocialIcon href="https://instagram.com/gangesofficial" icon={<Instagram className="w-5 h-5" />} />
                            <SocialIcon href="https://linkedin.com/company/gangesofficial" icon={<Linkedin className="w-5 h-5" />} />
                            <SocialIcon href="https://x.com/Gangesofficial" icon={<Twitter className="w-5 h-5" />} />
                            <SocialIcon href="https://facebook.com/people/Ganges/61583564062540/" icon={<Facebook className="w-5 h-5" />} />
                        </div>
                    </div>
                </div>

                {/* Middle Section: Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">

                    {/* Platform */}
                    <div>
                        <h4 className="text-white font-serif font-bold text-lg mb-6">Platform</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/">Home</FooterLink>
                            <FooterLink href="/how-it-works">How It Works</FooterLink>
                            <FooterLink href="/pricing">Pricing & Rates</FooterLink>
                            <FooterLink href="/partners">For Partners</FooterLink>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-serif font-bold text-lg mb-6">Company</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/about">About Us</FooterLink>
                            <FooterLink href="/newsroom">Newsroom</FooterLink>
                            <FooterLink href="/careers">Careers</FooterLink>
                            <FooterLink href="/contact">Contact</FooterLink>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="text-white font-serif font-bold text-lg mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <FooterLink href="/privacy">Privacy Policy</FooterLink>
                            <FooterLink href="/terms">Terms of Service</FooterLink>
                            <FooterLink href="/refund">Refund Policy</FooterLink>
                            <FooterLink href="/shipping-policy">Shipping Policy</FooterLink>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-serif font-bold text-lg mb-6">Contact</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-saffron mt-1 shrink-0" />
                                <a href="mailto:support@ganges.world" className="hover:text-white transition-colors">support@ganges.world</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-saffron mt-1 shrink-0" />
                                <span className="text-white/60">
                                    Jaipur, India<br />
                                    (Global Operations)
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center bg-white/5 rounded-2xl p-6 border border-white/5">
                    <p className="text-sm text-white/40 font-medium">
                        © {new Date().getFullYear()} Ganges Logistics Pvt Ltd. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 mt-4 md:mt-0">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs text-green-400 font-bold uppercase tracking-wider">Systems Operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <li>
            <Link href={href} className="text-white/60 hover:text-saffron transition-colors hover:translate-x-1 inline-block duration-200">
                {children}
            </Link>
        </li>
    );
}

function SocialIcon({ href, icon }: { href: string, icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/60 hover:bg-saffron hover:text-navy transition-all duration-300 hover:-translate-y-1"
        >
            {icon}
        </a>
    )
}
