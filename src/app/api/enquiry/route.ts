import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { HONEYPOT_FIELD, MIN_FILL_MS, enquiryText, validateEnquiry, type Enquiry } from "@/lib/enquiry";
import { SUPPORT_EMAIL } from "@/lib/site-config";

/**
 * Receives the /sourcing enquiry form and emails it to the team through
 * Resend (https://resend.com/docs/api-reference/emails/send-email).
 * Settings are in .env.example. Never log what the visitor typed.
 */
const RESEND_URL = process.env.RESEND_API_URL?.trim() || "https://api.resend.com/emails";
const TO = process.env.ENQUIRY_TO_EMAIL?.trim() || SUPPORT_EMAIL;
const FROM = process.env.ENQUIRY_FROM_EMAIL?.trim() || "Ganges Website <enquiries@ganges.world>";

const MAX_BODY = 20_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Per server instance, so a light brake on repeat senders rather than a hard limit.
const recent = new Map<string, number[]>();

function tooMany(ip: string): boolean {
    const now = Date.now();
    for (const [key, times] of recent) {
        if (now - times[times.length - 1] > RATE_WINDOW_MS) recent.delete(key);
    }
    const times = (recent.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
    if (times.length >= RATE_LIMIT) return true;
    recent.set(ip, [...times, now]);
    return false;
}

/** Only our own pages may post here. */
function sameOrigin(req: Request): boolean {
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    try {
        return new URL(req.headers.get("origin") ?? "").host === host;
    } catch {
        return false;
    }
}

const fail = (code: string, status: number, extra?: object) => NextResponse.json({ ok: false, code, ...extra }, { status });

async function deliver(e: Enquiry, apiKey: string): Promise<boolean> {
    const text = `New sourcing enquiry from ganges.world/sourcing\n\n${enquiryText(e)}\n\nReply to this email to answer ${e.name}.`;
    const product = e.product.replace(/\s+/g, " ");
    try {
        const res = await fetch(RESEND_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                // The same enquiry sent twice within 24 hours arrives once.
                "Idempotency-Key": createHash("sha256").update(text).digest("hex"),
            },
            body: JSON.stringify({
                from: FROM,
                to: [TO],
                reply_to: e.email,
                subject: `Sourcing enquiry: ${product.length > 60 ? `${product.slice(0, 60)}…` : product} (${e.country})`,
                text,
            }),
            signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) console.error(`Enquiry email failed: Resend returned ${res.status}`);
        return res.ok;
    } catch (error) {
        console.error(`Enquiry email failed: ${error instanceof Error ? error.name : "unknown error"}`);
        return false;
    }
}

export async function POST(req: Request) {
    if (!sameOrigin(req)) return fail("forbidden", 403);
    if (!req.headers.get("content-type")?.includes("application/json")) return fail("invalid", 415);
    if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return fail("invalid", 413);

    let body: Record<string, unknown>;
    try {
        const raw = await req.text();
        if (raw.length > MAX_BODY) return fail("invalid", 413);
        const parsed: unknown = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail("invalid", 400);
        body = parsed as Record<string, unknown>;
    } catch {
        return fail("invalid", 400);
    }

    // Say so instead of faking success: if a browser's autofill trips this, the person must know to use WhatsApp.
    if (body[HONEYPOT_FIELD] || !(Number(body.elapsedMs) >= MIN_FILL_MS)) return fail("spam", 400);

    const { data, errors } = validateEnquiry(body);
    if (Object.keys(errors).length) return fail("validation", 422, { errors });

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) return fail("unavailable", 503);

    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (tooMany(ip)) return fail("rate_limited", 429);

    return (await deliver(data, apiKey)) ? NextResponse.json({ ok: true }) : fail("delivery", 502);
}
