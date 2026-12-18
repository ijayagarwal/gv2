"use client";
/* eslint-disable @next/next/no-img-element -- 48px logo with explicit dimensions; not worth an optimisation round-trip */

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { NotificationBar } from "@/components/notification-bar";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";

const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Sourcing", href: "/sourcing" },
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    const pathname = usePathname();
    const isHome = pathname === "/";

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-[100] flex flex-col">
                {/* Main Header */}
                <header
                    className={cn(
                        "transition-all duration-300 font-sans w-full",
                        isScrolled || !isHome
                            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
                            : "bg-white/40 backdrop-blur-md py-5 border-b border-white/20"
                    )}
                >
                    <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">

                        {/* Left Container: Toggle + Logo */}
                        <div className="flex items-center gap-3 md:gap-0">
                            {/* Mobile Toggle */}
                            <button
                                type="button"
                                className="md:hidden text-navy p-1 mr-2"
                                onClick={() => setMobileMenuOpen(true)}
                                aria-label="Open menu"
                                aria-expanded={mobileMenuOpen}
                                aria-controls="mobile-menu"
                            >
                                <Menu className="w-6 h-6" />
                            </button>

                            {/* Logo */}
                            <Link href="/" className="flex items-center gap-2 md:gap-3 group" aria-label="Ganges home">
                                <div className="relative w-8 h-8 md:w-12 md:h-12 overflow-hidden rounded-full border border-navy/10">
                                    <img
                                        src="/images/Ganges_logo.png"
                                        alt=""
                                        width={48}
                                        height={48}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform"
                                    />
                                </div>
                                <span className={cn("text-xl md:text-3xl font-serif font-bold tracking-tight text-navy")}>
                                    Ganges
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <nav aria-label="Main" className="hidden md:flex items-center gap-8">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-navy/80 hover:text-saffron transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Auth Buttons - Visible on Mobile too */}
                        <div className="flex items-center gap-2.5 md:gap-5">
                            {/* One-tap WhatsApp — always visible, on every page */}
                            <a
                                href={whatsappLink(WHATSAPP_MESSAGES.general)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Chat with Ganges on WhatsApp at ${WHATSAPP_DISPLAY}`}
                                title="Chat with us on WhatsApp"
                                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white font-bold px-2.5 py-2 md:px-4 md:py-2.5 text-xs md:text-sm shadow-md hover:bg-[#1EBE5B] hover:shadow-lg transition-all hover:scale-105 whitespace-nowrap"
                            >
                                <WhatsAppIcon className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                                <span className="hidden lg:inline">WhatsApp</span>
                            </a>
                            <Link href="https://dashboard.ganges.world" className="hidden sm:inline text-xs md:text-sm font-semibold text-navy hover:text-navy-light underline-offset-4 hover:underline whitespace-nowrap">
                                Sign In
                            </Link>
                            <Link
                                href="https://dashboard.ganges.world"
                                className="bg-saffron hover:bg-saffron-light text-navy font-bold py-1.5 px-3 md:py-2.5 md:px-6 rounded-full transition-transform hover:scale-105 shadow-md hover:shadow-lg text-xs md:text-sm whitespace-nowrap"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                </header>
                <NotificationBar />
            </div>

            {/* Mobile Menu Sidebar Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/60 z-[110] md:hidden transition-opacity duration-300",
                    mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setMobileMenuOpen(false)}
            />

            {/* Sidebar Drawer */}
            <div
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                aria-hidden={!mobileMenuOpen}
                inert={!mobileMenuOpen}
                className={cn(
                "fixed top-0 left-0 bottom-0 w-[80%] max-w-xs bg-white shadow-2xl z-[120] md:hidden transform transition-transform duration-300 ease-in-out flex flex-col p-6 gap-6 overflow-y-auto",
                mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-serif font-bold text-navy">Menu</span>
                    <button type="button" onClick={() => setMobileMenuOpen(false)} className="p-1 text-navy" aria-label="Close menu">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav aria-label="Mobile" className="flex flex-col gap-2">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-navy/80 hover:text-saffron py-3 border-b border-gray-50"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* WhatsApp + Auth CTAs inside the drawer */}
                <div className="flex flex-col gap-3">
                    <a
                        href={whatsappLink(WHATSAPP_MESSAGES.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold py-3.5 px-5 rounded-full shadow-lg transition-colors"
                    >
                        <WhatsAppIcon className="w-5 h-5" />
                        Chat on WhatsApp
                    </a>
                    <Link
                        href="https://dashboard.ganges.world"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-light text-navy font-bold py-3.5 px-5 rounded-full transition-colors"
                    >
                        Sign Up
                    </Link>
                    <Link
                        href="https://dashboard.ganges.world"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-center gap-2 border border-navy/20 text-navy font-bold py-3.5 px-5 rounded-full hover:border-saffron hover:text-saffron-dark transition-colors"
                    >
                        Sign In
                    </Link>
                </div>

                <div className="mt-auto">
                    <p className="text-xs text-gray-400 text-center">
                        {WHATSAPP_DISPLAY}
                    </p>
                    <p className="text-xs text-gray-400 text-center mt-1">© 2026 Ganges Platform</p>
                </div>
            </div>
        </>
    );
}
