"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Store, ArrowRight } from "lucide-react";

export function MarketplaceComingSoon() {
    return (
        <section className="py-16 sm:py-20 md:py-24 bg-cream relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-saffron/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-navy/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-navy via-navy to-navy-light p-6 sm:p-10 md:p-14 text-center shadow-2xl border border-white/10"
                >
                    {/* Animated dotted backdrop */}
                    <div className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: `radial-gradient(circle, #F59E0B 1px, transparent 1px)`,
                            backgroundSize: '24px 24px'
                        }}>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                        {/* Live Pill */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-saffron/20 border border-saffron/40 text-saffron text-xs sm:text-sm font-semibold tracking-wide mb-5 sm:mb-6 backdrop-blur-md"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                            </span>
                            Now Live · Ganges Haat
                        </motion.div>

                        {/* Icon */}
                        <motion.div
                            initial={{ scale: 0, rotate: -45 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, type: "spring" }}
                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-saffron/15 border border-saffron/30 flex items-center justify-center mb-5 sm:mb-6 shadow-[0_0_40px_rgba(245,158,11,0.25)]"
                        >
                            <Store className="w-8 h-8 sm:w-10 sm:h-10 text-saffron" />
                        </motion.div>

                        {/* Heading */}
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white font-bold mb-3 sm:mb-4 leading-tight">
                            Shop Haat:<br className="hidden sm:block" />
                            <span className="text-saffron italic"> Verified Indian Sellers &amp; Artisans</span>
                        </h2>

                        {/* Sub-copy */}
                        <p className="text-sm sm:text-base md:text-lg text-white/70 font-sans max-w-xl mx-auto leading-relaxed mb-6 sm:mb-7">
                            Handcrafted textiles, décor, jewellery and more — straight from verified
                            makers across India. Transparent pricing and one-click international
                            shipping to your door.
                        </p>

                        {/* Trust points */}
                        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mb-7 sm:mb-9 text-xs sm:text-sm text-white/80 font-medium">
                            {["Verified sellers", "Authentic handmade", "Ships worldwide"].map((item) => (
                                <span key={item} className="inline-flex items-center gap-1.5">
                                    <BadgeCheck className="w-4 h-4 text-saffron" />
                                    {item}
                                </span>
                            ))}
                        </div>

                        {/* CTA */}
                        <motion.a
                            whileHover={{ y: -2 }}
                            href="https://haat.ganges.world"
                            className="group inline-flex items-center justify-center gap-2 bg-saffron hover:bg-saffron-light text-navy text-sm sm:text-base font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-full shadow-[0_0_30px_rgba(245,158,11,0.35)] transition-all w-full sm:w-auto max-w-xs"
                        >
                            Shop Haat Now
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
