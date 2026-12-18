"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Wrench, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { DASHBOARD_MAINTENANCE, WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";

const DASHBOARD_HOST = "dashboard.ganges.world";

/**
 * TEMPORARY: while the customer dashboard is under maintenance
 * (DASHBOARD_MAINTENANCE in src/lib/site-config.ts), any click on a link to
 * dashboard.ganges.world (Sign In, Sign Up, "Get your free Indian address"…)
 * opens this notice instead of leaving the site. Set the flag to false to
 * restore the normal links; no other change is needed.
 */
export function DashboardMaintenanceGate() {
    const [open, setOpen] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);

    // Intercept clicks on any dashboard link, site-wide.
    useEffect(() => {
        if (!DASHBOARD_MAINTENANCE) return;
        function onClick(e: MouseEvent) {
            const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
            if (!a) return;
            let host = "";
            try {
                host = new URL(a.href, window.location.href).hostname;
            } catch {
                return;
            }
            if (host !== DASHBOARD_HOST) return;
            e.preventDefault();
            setOpen(true);
        }
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

    // Focus, Escape to close, and lock page scroll while open.
    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [open]);

    if (!open) return null;

    return createPortal(
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4" role="presentation">
            <div className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="maintenance-notice-title"
                aria-describedby="maintenance-notice-text"
                className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl"
            >
                <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    className="absolute right-4 top-4 rounded-full p-1.5 text-navy/50 hover:bg-navy/5 hover:text-navy"
                    aria-label="Close"
                >
                    <X className="h-5 w-5" />
                </button>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-saffron/15">
                    <Wrench className="h-8 w-8 text-saffron-dark" aria-hidden="true" />
                </div>
                <h2 id="maintenance-notice-title" className="mt-5 font-serif text-2xl font-bold text-navy">
                    Site under maintenance
                </h2>
                <p id="maintenance-notice-text" className="mt-3 leading-relaxed text-navy/70">
                    Sign-in and sign-up are temporarily unavailable while we upgrade the dashboard. Message us on WhatsApp and our team will
                    set you up and help with your account, Indian address or shipments.
                </p>
                <a
                    href={whatsappLink(WHATSAPP_MESSAGES.dashboardMaintenance)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-white shadow-lg hover:bg-[#1EBE5B]"
                >
                    <WhatsAppIcon className="h-5 w-5" />
                    Message us on WhatsApp
                </a>
                <p className="mt-3 text-xs text-navy/50">{WHATSAPP_DISPLAY}</p>
            </div>
        </div>,
        document.body,
    );
}
