"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Wrench, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";

/**
 * TEMPORARY: the customer dashboard is under maintenance, so "Sign In" opens
 * this notice instead of linking to dashboard.ganges.world. To restore the
 * normal link, replace <SignInButton /> in header.tsx with a link to
 * DASHBOARD_URL.
 */
export function SignInButton({ className, children = "Sign In", onOpen }: { className?: string; children?: React.ReactNode; onOpen?: () => void }) {
    const [open, setOpen] = useState(false);
    const closeRef = useRef<HTMLButtonElement>(null);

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

    return (
        <>
            <button
                type="button"
                className={className}
                aria-haspopup="dialog"
                onClick={() => {
                    onOpen?.();
                    setOpen(true);
                }}
            >
                {children}
            </button>

            {open &&
                createPortal(
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-4" role="presentation">
                    <div className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="sign-in-notice-title"
                        aria-describedby="sign-in-notice-text"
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
                        <h2 id="sign-in-notice-title" className="mt-5 font-serif text-2xl font-bold text-navy">
                            Site under maintenance
                        </h2>
                        <p id="sign-in-notice-text" className="mt-3 leading-relaxed text-navy/70">
                            Sign-in is temporarily unavailable while we upgrade the dashboard. Message us on WhatsApp and our team will help you
                            with your account, address or shipments.
                        </p>
                        <a
                            href={whatsappLink(WHATSAPP_MESSAGES.signIn)}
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
            )}
        </>
    );
}
