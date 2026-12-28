import Script from "next/script";
import { ClickTracker } from "@/components/analytics/click-tracker";
import { GA_MEASUREMENT_ID, LINKED_DOMAINS, LIVE_HOSTS } from "@/lib/analytics-config";

/**
 * GA4 tag with cross-domain measurement to the dashboard (so a visit that
 * starts on ganges.world and signs up on dashboard.ganges.world stays one
 * session), plus the site-wide click tracker.
 *
 * Google's script loads on the live site only. On localhost and preview
 * deployments events still reach window.dataLayer, so they can be checked
 * in the browser console, but nothing is sent to Google.
 */
export function Analytics() {
    if (!GA_MEASUREMENT_ID) return null;
    const config = JSON.stringify({ linker: { domains: LINKED_DOMAINS } });
    return (
        <>
            <Script id="google-analytics" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', ${config});
if (${JSON.stringify(LIVE_HOSTS)}.indexOf(location.hostname) !== -1) {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
  document.head.appendChild(s);
}`}
            </Script>
            <ClickTracker />
        </>
    );
}
