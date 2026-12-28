"use client";

/* eslint-disable @next/next/no-img-element -- 40px logo with explicit dimensions, same as the header */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Copy, Mail, MapPin, Package, Phone, Settings, UserPlus, X } from "lucide-react";
import { ANALYTICS_EVENTS } from "@/lib/analytics-config";
import { leadParams, track } from "@/lib/track";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import {
    DASHBOARD_MAINTENANCE,
    PHONE_MOBILE,
    SUPPORT_EMAIL,
    WHATSAPP_DISPLAY,
    WHATSAPP_MESSAGES,
    whatsappLink,
} from "@/lib/site-config";

const DASHBOARD_HOST = "dashboard.ganges.world";

const HELP_ITEMS = [
    { icon: UserPlus, label: "Create your account" },
    { icon: MapPin, label: "Get your free Indian address" },
    { icon: Package, label: "Track or ship your parcels" },
] as const;

const EMAIL_SUBJECT = "Help with my Ganges account";
const EMAIL_OPTIONS = [
    {
        label: "Gmail",
        href: `https://mail.google.com/mail/?view=cm&fs=1&to=${SUPPORT_EMAIL}&su=${encodeURIComponent(EMAIL_SUBJECT)}`,
        external: true,
    },
    {
        label: "Outlook",
        href: `https://outlook.live.com/mail/0/deeplink/compose?to=${SUPPORT_EMAIL}&subject=${encodeURIComponent(EMAIL_SUBJECT)}`,
        external: true,
    },
    { label: "Mail app", href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`, external: false },
] as const;

const noopSubscribe = () => () => {};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * TEMPORARY: while the customer dashboard is under maintenance
 * (DASHBOARD_MAINTENANCE in src/lib/site-config.ts), any click on a link to
 * dashboard.ganges.world (Sign In, Sign Up, "Get your free Indian address"…)
 * opens this notice instead of leaving the site. Set the flag to false to
 * restore the normal links; no other change is needed.
 */
export function DashboardMaintenanceGate() {
    const [open, setOpen] = useState(false);
    const [emailOpen, setEmailOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const triggerRef = useRef<HTMLElement | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [moreBelow, setMoreBelow] = useState(false);
    const reduceMotion = useReducedMotion();

    // true only in the browser, so the portal never renders on the server.
    const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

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
            triggerRef.current = a;
            setEmailOpen(false);
            setCopied(false);
            setOpen(true);
        }
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

    // While open: focus the dialog, keep Tab inside it, close on Escape,
    // lock page scroll, and hand focus back to the link that opened it.
    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") {
                setOpen(false);
                return;
            }
            if (e.key !== "Tab" || !dialogRef.current) return;
            const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const trigger = triggerRef.current;
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
            trigger?.focus({ preventScroll: true });
        };
    }, [open]);

    // Re-check the "more below" fade whenever the popup or its content changes size.
    useEffect(() => {
        if (!open) return;
        const el = scrollRef.current;
        const content = contentRef.current;
        if (!el || !content) return;
        const ro = new ResizeObserver(() => setMoreBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 8));
        ro.observe(el);
        ro.observe(content);
        return () => ro.disconnect();
    }, [open]);

    if (!mounted) return null;

    const close = () => setOpen(false);

    function updateFade() {
        const el = scrollRef.current;
        if (el) setMoreBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 8);
    }

    async function copyEmail() {
        track(ANALYTICS_EVENTS.email, { ...leadParams("proxy", "maintenance_popup"), method: "copy" });
        try {
            await navigator.clipboard.writeText(SUPPORT_EMAIL);
        } catch {
            // Clipboard API blocked (old browser / insecure context): fall back to a hidden textarea.
            const t = document.createElement("textarea");
            t.value = SUPPORT_EMAIL;
            t.style.position = "fixed";
            t.style.opacity = "0";
            document.body.appendChild(t);
            t.select();
            document.execCommand("copy");
            t.remove();
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
    }

    return createPortal(
        <AnimatePresence>
            {open && (
                <div
                    key="maintenance-notice"
                    className="fixed inset-0 z-[300] flex items-end justify-center sm:items-center sm:p-4"
                    role="presentation"
                >
                    <motion.div
                        className="absolute inset-0 bg-navy-dark/75 backdrop-blur-md"
                        onClick={close}
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    />

                    <motion.div
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="maintenance-notice-title"
                        aria-describedby="maintenance-notice-text"
                        data-cta-location="maintenance_popup"
                        className="relative flex max-h-[95dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-white shadow-[0_30px_80px_-20px_rgba(18,26,54,0.6)] sm:max-h-[92dvh] sm:max-w-lg sm:rounded-[28px]"
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    >
                        <div
                            ref={scrollRef}
                            onScroll={updateFade}
                            className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain"
                        >
                            <div ref={contentRef}>
                                {/* Header band */}
                                <div className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-navy-light px-6 pb-8 pt-6 text-white sm:px-8 short:pb-5 short:pt-4">
                                    <div className="bg-noise pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
                                    <div
                                        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-saffron/25 blur-3xl"
                                        aria-hidden="true"
                                    />
                                    <div
                                        className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-[#25D366]/15 blur-3xl"
                                        aria-hidden="true"
                                    />

                                    {/* Mobile drag-handle look */}
                                    <div className="relative mx-auto mb-4 h-1 w-10 short:mb-2 rounded-full bg-white/25 sm:hidden" aria-hidden="true" />

                                    <div className="relative flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <img
                                                src="/images/Ganges_logo.png"
                                                alt=""
                                                width={36}
                                                height={36}
                                                className="h-9 w-9 rounded-full bg-white object-cover ring-2 ring-white/20"
                                            />
                                            <span className="font-serif text-lg font-bold tracking-tight">Ganges</span>
                                        </div>
                                        <button
                                            ref={closeRef}
                                            type="button"
                                            onClick={close}
                                            className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                                            aria-label="Close"
                                        >
                                            <X className="h-5 w-5" />
                                        </button>
                                    </div>

                                    <div className="relative mt-7 flex items-start gap-4 short:mt-4">
                                        <div className="relative flex h-14 w-14 shrink-0 short:h-11 short:w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-light to-saffron-dark shadow-lg shadow-saffron/30">
                                            <motion.span
                                                className="flex"
                                                animate={reduceMotion ? undefined : { rotate: 360 }}
                                                transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                                            >
                                                <Settings className="h-7 w-7 text-white short:h-6 short:w-6" aria-hidden="true" />
                                            </motion.span>
                                        </div>
                                        <div>
                                            <span className="inline-flex items-center gap-2 rounded-full border border-saffron/30 bg-saffron/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-saffron-light">
                                                <span className="relative flex h-2 w-2" aria-hidden="true">
                                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron-light opacity-75 motion-reduce:animate-none" />
                                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron-light" />
                                                </span>
                                                Upgrade in progress
                                            </span>
                                            <h2
                                                id="maintenance-notice-title"
                                                className="mt-2.5 text-balance font-serif text-2xl font-bold leading-tight sm:text-[1.7rem] short:mt-1.5 short:text-xl sm:short:text-2xl"
                                            >
                                                We&rsquo;re upgrading your dashboard
                                            </h2>
                                        </div>
                                    </div>

                                    <p id="maintenance-notice-text" className="relative mt-4 text-[15px] leading-relaxed text-white/75 short:mt-3 short:text-sm">
                                        Sign-in and sign-up are paused for a short while. The rest of the site works as normal, and our team is
                                        on WhatsApp to help you in the meantime.
                                    </p>
                                </div>

                                {/* Body */}
                                <div className="px-6 pb-6 pt-6 sm:px-8 sm:pb-8 short:pt-4 sm:short:pb-5">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-navy/45">Our team can still help you</p>
                                    <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                                        {HELP_ITEMS.map(({ icon: Icon, label }) => (
                                            <li
                                                key={label}
                                                className="flex items-center gap-3 rounded-2xl border border-navy/10 bg-cream px-3.5 py-3 sm:flex-col sm:items-start sm:gap-2.5 short:py-2.5 sm:short:flex-row sm:short:items-center sm:short:gap-2.5 sm:short:px-3"
                                            >
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-saffron/15">
                                                    <Icon className="h-4 w-4 text-saffron-dark" aria-hidden="true" />
                                                </span>
                                                <span className="text-sm font-medium leading-snug text-navy">{label}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <a
                                        href={whatsappLink(WHATSAPP_MESSAGES.dashboardMaintenance)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group mt-6 short:mt-4 flex w-full items-center justify-between gap-3 rounded-2xl bg-[#25D366] py-3 pl-3 pr-5 text-white shadow-lg shadow-[#25D366]/30 transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B] hover:shadow-xl hover:shadow-[#25D366]/35 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
                                    >
                                        <span className="flex items-center gap-3">
                                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                                                <WhatsAppIcon className="h-5 w-5" />
                                            </span>
                                            <span className="flex flex-col text-left">
                                                <span className="font-bold leading-tight">Message us on WhatsApp</span>
                                                <span className="text-xs text-white/85">{WHATSAPP_DISPLAY}</span>
                                            </span>
                                        </span>
                                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                    </a>

                                    <div className="mt-3 grid grid-cols-2 gap-2">
                                        <a
                                            href={`tel:${PHONE_MOBILE}`}
                                            className="flex items-center justify-center gap-2 rounded-xl border border-navy/15 px-3 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30"
                                        >
                                            <Phone className="h-4 w-4" aria-hidden="true" />
                                            Call us
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => setEmailOpen((v) => !v)}
                                            aria-expanded={emailOpen}
                                            aria-controls="maintenance-email-options"
                                            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 ${emailOpen ? "border-navy/30 bg-navy/5" : "border-navy/15"}`}
                                        >
                                            <Mail className="h-4 w-4" aria-hidden="true" />
                                            Email us
                                            <ChevronDown
                                                className={`h-4 w-4 text-navy/50 transition-transform ${emailOpen ? "rotate-180" : ""}`}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </div>

                                    {/* Email options: a bare mailto: does nothing on computers with no mail app set up. */}
                                    <AnimatePresence initial={false}>
                                        {emailOpen && (
                                            <motion.div
                                                id="maintenance-email-options"
                                                key="email-options"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="mt-2 rounded-2xl border border-navy/10 bg-cream p-3">
                                                    <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 ring-1 ring-navy/10">
                                                        <Mail className="h-4 w-4 shrink-0 text-saffron-dark" aria-hidden="true" />
                                                        <span className="min-w-0 flex-1 select-all truncate text-sm font-semibold text-navy">
                                                            {SUPPORT_EMAIL}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={copyEmail}
                                                            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-navy px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40"
                                                        >
                                                            {copied ? (
                                                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                                            ) : (
                                                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                                            )}
                                                            {copied ? "Copied" : "Copy"}
                                                        </button>
                                                    </div>
                                                    <span className="sr-only" aria-live="polite">
                                                        {copied ? "Email address copied" : ""}
                                                    </span>
                                                    <div className="mt-2 grid grid-cols-3 gap-2">
                                                        {EMAIL_OPTIONS.map(({ label, href, external }) => (
                                                            <a
                                                                key={label}
                                                                href={href}
                                                                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                                                className="rounded-lg border border-navy/10 bg-white px-2 py-2 text-center text-xs font-semibold text-navy transition-colors hover:border-navy/30 hover:bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30"
                                                            >
                                                                {label}
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <button
                                        type="button"
                                        onClick={close}
                                        className="mx-auto mt-4 short:mt-2 block rounded-lg px-3 py-1.5 text-sm font-medium text-navy/55 underline-offset-4 transition-colors hover:text-navy hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30"
                                    >
                                        Continue browsing
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Soft fade + arrow when there is more to scroll to (short or zoomed-in windows). */}
                        <div
                            className={`pointer-events-none absolute inset-x-0 bottom-0 flex h-16 items-end justify-center bg-gradient-to-t from-white via-white/85 to-transparent pb-2 transition-opacity duration-200 ${moreBelow ? "opacity-100" : "opacity-0"}`}
                            aria-hidden="true"
                        >
                            <ChevronDown className="h-5 w-5 animate-bounce text-navy/40 motion-reduce:animate-none" />
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body,
    );
}
