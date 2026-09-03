"use client";

import Link from "next/link";
import { ArrowRight, AlertCircle, Clock, ShieldCheck } from "lucide-react";
import { WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { motion } from "framer-motion";

export default function MaintenancePage() {
    return (
        <main className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">

            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-saffron/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-navy-light/10 rounded-full blur-[120px]" />
                <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 max-w-2xl w-full bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-3xl p-8 md:p-12 text-center"
            >
                {/* Icon */}
                <div className="flex justify-center mb-8">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center border border-white/10 relative shadow-[0_0_30px_rgba(245,158,11,0.2)]">
                        <Clock className="w-10 h-10 text-saffron" />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-pulse border-2 border-[#0f172a]">
                            <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 tracking-tight">
                    We Are Upgrading
                </h1>

                <p className="text-lg text-white/60 mb-10 leading-relaxed">
                    Ganges is currently undergoing scheduled maintenance to enhance your global shipping experience.
                    <br className="hidden md:block" />
                    Our systems will be back online shortly.
                </p>

                {/* Status Box */}
                <div className="bg-white/5 rounded-xl p-6 mb-10 border border-white/5 text-left">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="flex h-3 w-3 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        Operations Are Active
                    </h3>
                    <p className="text-white/60 text-sm mb-4">
                        While the dashboard is paused, our logistics team is fully operational.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <StatusItem text="Package Receiving" />
                        <StatusItem text="Shipment Consolidation" />
                        <StatusItem text="International Dispatch" />
                        <StatusItem text="Customer Support" />
                    </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col gap-4">
                    <a
                        href={whatsappLink(WHATSAPP_MESSAGES.support)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1EBE5B] text-white font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-[#25D366]/30 transition-all hover:-translate-y-1"
                    >
                        <WhatsAppIcon className="w-5 h-5" />
                        Chat with Support on WhatsApp
                    </a>

                    <Link
                        href="/"
                        className="text-white/40 hover:text-white text-sm font-medium transition-colors mt-4"
                    >
                        Return to Home Page
                    </Link>
                </div>

            </motion.div>

            <div className="absolute bottom-8 left-0 right-0 text-center">
                <p className="text-white/20 text-xs uppercase tracking-widest font-bold">Ganges Logistics Pvt Ltd</p>
            </div>

        </main>
    );
}

function StatusItem({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-2 text-sm text-white/50">
            <ShieldCheck className="w-4 h-4 text-saffron/70" />
            {text}
        </div>
    )
}
