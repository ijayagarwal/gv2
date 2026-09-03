"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

/**
 * Site-wide floating WhatsApp button. Rendered once from the root layout so
 * every page — home, country landers, legal pages — is one tap away from chat.
 */
export function WhatsAppFloat() {
    const [showTeaser, setShowTeaser] = useState(false);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        // Let the page settle before nudging the visitor.
        const timer = setTimeout(() => setShowTeaser(true), 3500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[95] flex flex-col items-end gap-3 print:hidden">
            <AnimatePresence>
                {showTeaser && !dismissed && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                        className="relative max-w-[15rem] rounded-2xl rounded-br-sm bg-white shadow-2xl border border-navy/10 px-4 py-3 pr-8"
                    >
                        <button
                            onClick={() => setDismissed(true)}
                            aria-label="Dismiss WhatsApp message"
                            className="absolute top-2 right-2 text-navy/30 hover:text-navy transition-colors"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                        <a
                            href={whatsappLink(WHATSAPP_MESSAGES.general)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block"
                        >
                            <p className="text-sm font-bold text-navy leading-snug">
                                Need something from India?
                            </p>
                            <p className="text-xs text-navy/60 mt-1 leading-relaxed">
                                Shop, ship or get it sourced — chat with us on WhatsApp.
                            </p>
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>

            <a
                href={whatsappLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with Ganges on WhatsApp at ${WHATSAPP_DISPLAY}`}
                title="Chat with us on WhatsApp"
                className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:bg-[#1EBE5B] hover:scale-105 active:scale-95 transition-all duration-300"
            >
                {/* Attention ring */}
                <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping [animation-duration:2.5s] pointer-events-none" />
                <WhatsAppIcon className="relative w-7 h-7 sm:w-8 sm:h-8" />
            </a>
        </div>
    );
}
