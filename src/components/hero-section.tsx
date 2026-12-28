"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { DASHBOARD_MAINTENANCE, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "@/components/whatsapp-button";


export function HeroSection() {
    const [isMuted, setIsMuted] = useState(true);
    const [isMounted, setIsMounted] = useState(false);

    // The YouTube player is the heaviest thing on the site. Mount it only
    // after the page has loaded and the browser is idle, so it never
    // competes with the headline and CTAs. Skip it entirely for visitors who
    // asked for less data or less motion — they get the navy backdrop.
    useEffect(() => {
        const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (connection?.saveData || reduceMotion) return;

        let idleId: number | undefined;
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        const mount = () => {
            if ("requestIdleCallback" in window) {
                idleId = window.requestIdleCallback(() => setIsMounted(true), { timeout: 2500 });
            } else {
                timeoutId = setTimeout(() => setIsMounted(true), 1500);
            }
        };

        if (document.readyState === "complete") mount();
        else window.addEventListener("load", mount, { once: true });

        return () => {
            window.removeEventListener("load", mount);
            if (idleId !== undefined) window.cancelIdleCallback(idleId);
            if (timeoutId !== undefined) clearTimeout(timeoutId);
        };
    }, []);

    return (
        <section data-cta-location="hero" className="relative min-h-[100svh] lg:min-h-[100vh] flex items-center bg-navy overflow-hidden pt-20">
            {/* Background Video */}
            <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden bg-navy pointer-events-none">
                {isMounted && (
                    <div className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2">
                        <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/J6I8W_GX4P8?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=J6I8W_GX4P8&controls=0&showinfo=0&rel=0&modestbranding=1&disablekb=1&playsinline=1`}
                            title="Ganges landing page"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
                        ></iframe>
                    </div>
                )}
            </div>

            {/* MyUS Style Gradient Overlay: Solid on left, fading to video on the right */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-navy via-navy/90 to-transparent md:bg-gradient-to-r md:from-navy md:via-navy/80 md:to-transparent lg:w-[150%]"></div>

            {/* Unmute Button — sits above the site-wide floating WhatsApp button */}
            <div className="absolute bottom-24 right-4 sm:bottom-28 sm:right-6 z-30">
                <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-3 sm:p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/20 shadow-lg group cursor-pointer"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                    {isMuted ? (
                        <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-white/80 group-hover:text-white" />
                    ) : (
                        <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-saffron group-hover:text-saffron-light" />
                    )}
                </button>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-20 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-16 sm:py-20">
                {/* Text Content */}
                <motion.div
                    // Not faded in: the headline must be visible before JavaScript loads.
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-2xl flex flex-col items-start text-left"
                >
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-saffron text-xs sm:text-sm font-semibold tracking-wide mb-6 sm:mb-8 shadow-sm backdrop-blur-md">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-saffron"></span>
                        </span>
                        Cross-Border E-Commerce Reimagined
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-5 sm:mb-6 drop-shadow-2xl">
                        Shop like you <br />
                        <span className="text-white/80">are in</span> <span className="text-saffron italic">India.</span>
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-white/90 font-light leading-relaxed mb-5 sm:mb-6 max-w-xl text-shadow-sm">
                        Access millions of products from domestic marketplaces and local artisans. We provide your <strong className="text-white font-medium">virtual Indian address</strong>, consolidate packages, and ship them globally. We handle the rest.
                    </p>

                    <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed mb-8 sm:mb-10 max-w-xl border-l-2 border-saffron pl-4">
                        And beyond proxy shopping, we are your <strong className="text-saffron font-semibold">trusted sourcing agent in India</strong> — whatever you want from India, we help you source it and get it crafted your way.
                    </p>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 w-full sm:w-auto items-stretch sm:items-center self-stretch sm:self-start">
                        {/* While the dashboard is down, WhatsApp comes first and this link turns into a quiet second button. */}
                        <Link
                            href="https://dashboard.ganges.world"
                            className={cn(
                                "group inline-flex items-center justify-center gap-3 whitespace-nowrap text-base sm:text-lg rounded-full transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto",
                                DASHBOARD_MAINTENANCE
                                    ? "order-2 bg-white/10 hover:bg-white/20 text-white font-medium py-4 px-8 border border-white/20 backdrop-blur-md"
                                    : "bg-saffron hover:bg-saffron-light text-navy font-bold py-4 px-8 sm:px-10 shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)]",
                            )}
                        >
                            Start Global Shopping <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <WhatsAppButton
                            message={WHATSAPP_MESSAGES.general}
                            size="lg"
                            className={cn("w-full sm:w-auto", DASHBOARD_MAINTENANCE && "order-1 whitespace-nowrap")}
                        >
                            Chat on WhatsApp
                        </WhatsAppButton>
                        <Link
                            href="/how-it-works"
                            className="order-3 inline-flex items-center justify-center gap-2 whitespace-nowrap bg-white/10 hover:bg-white/20 text-white text-base sm:text-lg font-medium py-4 px-8 rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto"
                        >
                            How it works
                        </Link>
                    </div>
                </motion.div>

                {/* Right side empty to let focus remain on video */}
                <div className="hidden lg:block"></div>
            </div>
        </section>
    );
}
