"use client";

/**
 * Root error boundary. It replaces the whole document (layout included), so the
 * site-wide WhatsApp button is re-declared here — even a crashed page stays one
 * tap away from a human.
 */
export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    const whatsappUrl =
        "https://wa.me/918209893843?text=" +
        encodeURIComponent("Hi Ganges! I hit an error on your website and need help.");

    return (
        <html lang="en">
            <body
                style={{
                    margin: 0,
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#1E2B58",
                    color: "#ffffff",
                    fontFamily: "ui-sans-serif, system-ui, sans-serif",
                    padding: "24px",
                    textAlign: "center",
                }}
            >
                <div style={{ maxWidth: "520px" }}>
                    <h1 style={{ fontSize: "2rem", marginBottom: "16px", fontWeight: 700 }}>
                        Something went wrong
                    </h1>
                    <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.6, marginBottom: "32px" }}>
                        Sorry about that — our team has been notified. You can retry, or just message
                        us on WhatsApp and we will help you right away.
                    </p>

                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "12px",
                            justifyContent: "center",
                        }}
                    >
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "10px",
                                background: "#25D366",
                                color: "#ffffff",
                                fontWeight: 700,
                                padding: "14px 28px",
                                borderRadius: "999px",
                                textDecoration: "none",
                            }}
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.437 9.886-9.884 9.886m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z" />
                            </svg>
                            Chat on WhatsApp
                        </a>

                        <button
                            onClick={() => reset()}
                            style={{
                                background: "#F59E0B",
                                color: "#1E2B58",
                                fontWeight: 700,
                                padding: "14px 28px",
                                borderRadius: "999px",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "1rem",
                            }}
                        >
                            Try again
                        </button>

                        {/* A full page load is intentional here: the app's client router may be the thing that crashed. */}
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a
                            href="/"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                padding: "14px 28px",
                                borderRadius: "999px",
                                border: "1px solid rgba(255,255,255,0.2)",
                                color: "#ffffff",
                                textDecoration: "none",
                                fontWeight: 600,
                            }}
                        >
                            Back to home
                        </a>
                    </div>

                    {error?.digest && (
                        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.75rem", marginTop: "24px" }}>
                            Reference: {error.digest}
                        </p>
                    )}
                </div>
            </body>
        </html>
    );
}
