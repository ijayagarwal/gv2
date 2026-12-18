import Script from "next/script";
import { ClickTracker } from "@/components/analytics/click-tracker";
import { GA_MEASUREMENT_ID, LINKED_DOMAINS } from "@/lib/analytics-config";

/**
 * GA4 tag with cross-domain measurement to the dashboard (so a visit that
 * starts on ganges.world and signs up on dashboard.ganges.world stays one
 * session), plus the site-wide click tracker.
 */
export function Analytics() {
    if (!GA_MEASUREMENT_ID) return null;
    const config = JSON.stringify({ linker: { domains: LINKED_DOMAINS } });
    return (
        <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', ${config});`}
            </Script>
            <ClickTracker />
        </>
    );
}
