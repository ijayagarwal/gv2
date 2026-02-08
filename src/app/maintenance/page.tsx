"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function MaintenancePage() {
    return (
        <main className="min-h-screen bg-cream flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-noise opacity-30 pointer-events-none"></div>
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-navy/5 rounded-full blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 max-w-3xl w-full bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-8 md:p-12 text-center"
            >
                <div className="flex justify-center mb-8">
                    <div className="w-20 h-20 bg-navy/5 rounded-full flex items-center justify-center border border-navy/10 relative">
                        <Info className="w-10 h-10 text-navy" />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-saffron rounded-full flex items-center justify-center animate-pulse">
                            <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                    </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">
                    System Maintenance
                </h1>

                <p className="text-lg md:text-xl text-navy/70 mb-8 leading-relaxed max-w-2xl mx-auto font-sans">
                    We are currently upgrading our platform to serve you better. The website interface is temporarily paused for enhancements.
                </p>

                <div className="bg-navy/5 rounded-2xl p-6 mb-10 border border-navy/5 text-left">
                    <h3 className="text-xl font-serif font-semibold text-navy mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        Services are Active
                    </h3>
                    <p className="text-navy/60 mb-4">
                        Although the dashboard is under maintenance, our operations are running full speed. You can still:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-navy/80 font-medium">
                        <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-saffron rounded-full" /> Place New Orders
                        </li>
                        <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-saffron rounded-full" /> Track Shipments
                        </li>
                        <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-saffron rounded-full" /> Get Shipping Rates
                        </li>
                        <li className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-saffron rounded-full" /> Contact Support
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col items-center gap-4">
                    <p className="text-navy/50 text-sm font-medium uppercase tracking-wider">Connect with us directly</p>

                    <a
                        href="https://wa.me/918209893843"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
                    >
                        <MessageCircle className="w-6 h-6" />
                        Chat on WhatsApp
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform opacity-80" />
                    </a>

                    <Link href="/" className="mt-6 text-navy/40 hover:text-navy font-medium text-sm transition-colors flex items-center gap-1 group">
                        <span className="group-hover:-translate-x-1 transition-transform">←</span> Return to Home
                    </Link>
                </div>

            </motion.div>

            {/* Footer minimal */}
            <div className="absolute bottom-6 text-navy/30 text-xs text-center z-10">
                &copy; 2026 Ganges Platform. India Goes Global.
            </div>
        </main>
    );
}
