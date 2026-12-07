import { ImageResponse } from "next/og";

/**
 * Generates the 1200×630 social card used by every page's og:image and
 * twitter:image. Pages point here via ogImagePath() in src/lib/seo.ts:
 *   /og?title=Shop%20from%20India&eyebrow=Package%20forwarding
 */

const NAVY = "#1E2B58";
const SAFFRON = "#F59E0B";

const clamp = (value: string | null, max: number, fallback: string) => {
    const text = (value ?? "").trim() || fallback;
    return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

export function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const title = clamp(searchParams.get("title"), 90, "Shop from India. Ship worldwide.");
    const eyebrow = clamp(searchParams.get("eyebrow"), 60, "");

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "64px 72px",
                    background: `linear-gradient(135deg, ${NAVY} 0%, #121A36 100%)`,
                    color: "white",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div
                        style={{
                            width: 72,
                            height: 72,
                            borderRadius: 999,
                            background: "white",
                            color: NAVY,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 44,
                            fontWeight: 800,
                        }}
                    >
                        G
                    </div>
                    <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>Ganges</div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    {eyebrow ? (
                        <div style={{ fontSize: 28, color: SAFFRON, fontWeight: 700, textTransform: "uppercase", letterSpacing: 2 }}>
                            {eyebrow}
                        </div>
                    ) : null}
                    <div style={{ fontSize: title.length > 50 ? 64 : 76, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1040 }}>
                        {title}
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
                    <div style={{ display: "flex" }}>www.ganges.world</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 14, height: 14, borderRadius: 999, background: SAFFRON }} />
                        From India to the world
                    </div>
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
            headers: {
                // Cards only change when copy changes; let the CDN keep them.
                "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
            },
        },
    );
}
