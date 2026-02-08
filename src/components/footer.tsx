"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, ArrowRight } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-navy text-white pt-20 pb-10 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6 group">
                            <div className="relative w-12 h-12 overflow-hidden rounded-full border border-white/10 bg-white p-1">
                                <img
                                    src="/images/Ganges_logo.png"
                                    alt="Ganges Logo"
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform"
                                />
                            </div>
                            <span className="text-3xl font-serif font-bold tracking-tight text-white">Ganges</span>
                        </Link>
                        <p className="text-saffron font-serif italic text-lg mb-6">India Goes Global</p>
                        <div className="flex gap-4">
                            <a
                                href="https://instagram.com/gangesofficial"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-white/5 rounded-full hover:bg-saffron hover:text-navy transition-all duration-300"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a
                                href="https://linkedin.com/company/gangesofficial"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-white/5 rounded-full hover:bg-saffron hover:text-navy transition-all duration-300"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a
                                href="https://facebook.com/people/Ganges/61583564062540/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-white/5 rounded-full hover:bg-saffron hover:text-navy transition-all duration-300"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Links Column 1 */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white/90">Support</h4>
                        <ul className="space-y-4">
                            <li><FooterLink href="#">FAQs</FooterLink></li>
                            <li><FooterLink href="#">What you cannot ship</FooterLink></li>
                            <li><FooterLink href="#">Refund & Cancellation</FooterLink></li>
                            <li><FooterLink href="#">Terms & Conditions</FooterLink></li>
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white/90">Partner</h4>
                        <ul className="space-y-4">
                            <li><FooterLink href="#">Become Ganges Ambassador</FooterLink></li>
                            <li><FooterLink href="#">Partner with Ganges</FooterLink></li>
                            <li><FooterLink href="#">Ganges B2B</FooterLink></li>
                        </ul>
                    </div>

                    {/* Contact / CTA */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white/90">Get in Touch</h4>
                        <p className="text-white/60 text-sm mb-6 leading-relaxed">
                            Have questions about shipping or sourcing? We're here to help you go global.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 text-saffron font-semibold hover:text-white transition-colors group"
                        >
                            Contact Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
                    <p>© {new Date().getFullYear()} Ganges. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link href={href} className="text-white/60 hover:text-saffron transition-colors text-sm block">
            {children}
        </Link>
    );
}
