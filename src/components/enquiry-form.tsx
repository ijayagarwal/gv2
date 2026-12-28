"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { ANALYTICS_EVENTS } from "@/lib/analytics-config";
import { COUNTRIES } from "@/lib/country-data";
import {
    ENQUIRY_FIELDS,
    HONEYPOT_FIELD,
    enquiryText,
    validateEnquiry,
    type Enquiry,
    type EnquiryErrors,
    type EnquiryField,
} from "@/lib/enquiry";
import { SUPPORT_EMAIL, SUPPORT_HOURS, whatsappLink } from "@/lib/site-config";
import { leadParams, track } from "@/lib/track";

const LOCATION = "enquiry_form";

const PROBLEMS: Record<string, string> = {
    rate_limited: "You have sent several enquiries in a short time. Please wait 10 minutes, or send this one on WhatsApp.",
    spam: "We could not accept the form. Please wait a few seconds and try again, or send it on WhatsApp.",
};
const DEFAULT_PROBLEM = "Sorry, your enquiry was not sent. Your details are still here. Please try again, or send them on WhatsApp.";

const noopSubscribe = () => () => {};

const INPUT =
    "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-navy placeholder:text-navy/50 focus:outline-none focus:ring-2 focus:ring-saffron";

/**
 * Sourcing enquiry form. Sends to /api/enquiry. Analytics gets only the
 * event and its page details, never anything the visitor typed.
 */
export function EnquiryForm() {
    const [errors, setErrors] = useState<EnquiryErrors>({});
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [problem, setProblem] = useState<string | null>(null);
    const [unsent, setUnsent] = useState<Enquiry | null>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const sentRef = useRef<HTMLHeadingElement>(null);
    const startedAt = useRef<number | null>(null);
    // The button works only once this code runs, so details can never end up in the page address.
    const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);

    useEffect(() => {
        if (status === "sent") sentRef.current?.focus();
    }, [status]);

    function onFirstInput() {
        if (startedAt.current !== null) return;
        startedAt.current = performance.now();
        track(ANALYTICS_EVENTS.enquiryStart, leadParams("sourcing", LOCATION));
    }

    function reportError(type: string) {
        track(ANALYTICS_EVENTS.enquiryError, { ...leadParams("sourcing", LOCATION), error_type: type });
    }

    function showErrors(found: EnquiryErrors) {
        setErrors(found);
        const first = (Object.keys(ENQUIRY_FIELDS) as EnquiryField[]).find((k) => found[k]);
        if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
        reportError("validation");
    }

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (status === "sending") return;
        const values = Object.fromEntries(new FormData(e.currentTarget));
        const { data, errors: found } = validateEnquiry(values);
        setProblem(null);
        setErrors({});
        if (Object.keys(found).length) return showErrors(found);

        setStatus("sending");
        let code = "network";
        try {
            const res = await fetch("/api/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...data,
                    [HONEYPOT_FIELD]: values[HONEYPOT_FIELD],
                    elapsedMs: startedAt.current === null ? 0 : Math.round(performance.now() - startedAt.current),
                }),
                signal: AbortSignal.timeout(15000),
            });
            const result = (await res.json()) as { ok: boolean; code?: string; errors?: EnquiryErrors };
            if (result.ok) {
                track(ANALYTICS_EVENTS.enquirySent, { ...leadParams("sourcing", LOCATION), method: "form" });
                setUnsent(null);
                setStatus("sent");
                return;
            }
            code = result.code ?? "unknown";
            if (result.errors) {
                setStatus("idle");
                return showErrors(result.errors);
            }
        } catch {
            // Offline, timed out, or the reply was not readable.
        }
        setStatus("idle");
        setUnsent(data);
        setProblem(PROBLEMS[code] ?? DEFAULT_PROBLEM);
        reportError(code);
    }

    /** A button, not a link: GA4 records the full address of outbound links, and this one holds personal details. */
    function sendOnWhatsApp() {
        if (!unsent) return;
        track(ANALYTICS_EVENTS.whatsApp, leadParams("sourcing", "enquiry_form_error"));
        window.open(whatsappLink(`Hi Ganges! I want to source a product from India.\n\n${enquiryText(unsent)}`), "_blank", "noopener,noreferrer");
    }

    if (status === "sent") {
        return (
            <div role="status" className="rounded-3xl border border-green-600/20 bg-white p-8 md:p-10 text-center shadow-sm">
                <CheckCircle2 className="mx-auto h-12 w-12 text-green-700" aria-hidden="true" />
                <h3 ref={sentRef} tabIndex={-1} className="mt-4 font-serif text-2xl font-bold text-navy outline-none">
                    Thank you. Your enquiry was sent.
                </h3>
                <p className="mt-3 text-navy/75">We will reply to the email address you gave us. Our team works {SUPPORT_HOURS}.</p>
                <button
                    type="button"
                    onClick={() => {
                        startedAt.current = null;
                        setStatus("idle");
                    }}
                    className="mt-6 rounded-lg px-3 py-2 font-semibold text-navy underline underline-offset-4 hover:text-saffron-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                >
                    Send another enquiry
                </button>
            </div>
        );
    }

    const field = (name: EnquiryField) => ({
        id: `enquiry-${name}`,
        name,
        maxLength: ENQUIRY_FIELDS[name].max,
        "aria-required": ENQUIRY_FIELDS[name].required !== null,
        "aria-invalid": Boolean(errors[name]),
        "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
        className: `${INPUT} ${errors[name] ? "border-red-600" : "border-navy/20"}`,
    });

    return (
        <form
            ref={formRef}
            method="post"
            action="/api/enquiry"
            noValidate
            onInput={onFirstInput}
            onSubmit={onSubmit}
            aria-label="Sourcing enquiry"
            className="relative rounded-3xl border border-navy/10 bg-white p-6 sm:p-8 md:p-10 shadow-sm"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field name="name" label="Your name" error={errors.name}>
                    <input type="text" autoComplete="name" {...field("name")} />
                </Field>
                <Field name="email" label="Email" error={errors.email}>
                    <input type="email" autoComplete="email" inputMode="email" {...field("email")} />
                </Field>
                <Field name="country" label="Your country" error={errors.country}>
                    <input type="text" autoComplete="country-name" list="enquiry-countries" {...field("country")} />
                    <datalist id="enquiry-countries">
                        {COUNTRIES.map((c) => (
                            <option key={c.slug} value={c.name} />
                        ))}
                    </datalist>
                </Field>
                <Field name="quantity" label="Quantity" error={errors.quantity}>
                    <input type="text" placeholder="For example: 1 piece, or 200" {...field("quantity")} />
                </Field>
                <Field name="product" label="What do you need?" error={errors.product} wide>
                    <textarea rows={4} placeholder="Product, material, size, colour, or how you will use it" {...field("product")} />
                </Field>
                <Field name="budget" label="Target budget" optional error={errors.budget}>
                    <input type="text" placeholder="For example: USD 500" {...field("budget")} />
                </Field>
                <Field name="link" label="Reference link" optional error={errors.link}>
                    <input type="text" inputMode="url" placeholder="A page that shows the product" {...field("link")} />
                </Field>
            </div>

            {/* Trap for bots: hidden from people and screen readers. */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label>
                    Leave this empty
                    <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
                </label>
            </div>

            <div role="alert">
                {problem && (
                    <div className="mt-6 rounded-2xl border border-red-600/30 bg-red-50 p-5 text-navy">
                        <p className="flex items-start gap-3 font-medium">
                            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                            {problem}
                        </p>
                        <button
                            type="button"
                            onClick={sendOnWhatsApp}
                            className="mt-4 inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-navy/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                        >
                            <WhatsAppIcon className="h-4 w-4 text-[#128C7E]" />
                            Send these details on WhatsApp
                        </button>
                        <p className="mt-3 text-sm text-navy/75">
                            Or email{" "}
                            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold underline underline-offset-2">
                                {SUPPORT_EMAIL}
                            </a>
                        </p>
                    </div>
                )}
            </div>

            <button
                type="submit"
                disabled={!ready || status === "sending"}
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-saffron px-8 py-4 text-base sm:text-lg font-bold text-navy shadow-lg transition-all hover:bg-saffron-light hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
            >
                {status === "sending" ? (
                    <LoaderCircle className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                ) : (
                    <Send className="h-5 w-5" aria-hidden="true" />
                )}
                {status === "sending" ? "Sending…" : "Send Enquiry"}
            </button>
            <p className="mt-4 text-center text-sm text-navy/70">
                We use these details to answer your enquiry. See our{" "}
                <Link href="/privacy" className="font-semibold text-navy underline underline-offset-2 hover:text-saffron-dark">
                    Privacy Policy
                </Link>
                .
            </p>
        </form>
    );
}

function Field({
    name,
    label,
    optional,
    error,
    wide,
    children,
}: {
    name: EnquiryField;
    label: string;
    optional?: boolean;
    error?: string;
    wide?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className={wide ? "sm:col-span-2" : undefined}>
            <label htmlFor={`enquiry-${name}`} className="text-sm font-semibold text-navy">
                {label}
                {optional && <span className="font-normal text-navy/65"> (optional)</span>}
            </label>
            {children}
            {error && (
                <p id={`enquiry-${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}
