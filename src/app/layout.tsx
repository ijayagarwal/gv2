import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";
import { ogImagePath } from "@/lib/seo";
import { organizationSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#1E2B58",
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

const DEFAULT_TITLE = "Ganges: Shop from India, Ship Worldwide & Source in India";
const DEFAULT_DESCRIPTION =
  "Ganges gives you a free Indian address to shop Indian stores, consolidates your parcels and ships them worldwide, and works as your sourcing agent in India.";

/**
 * Site-wide defaults. Every route sets its own title, description, canonical
 * and social image via buildMetadata() in src/lib/seo.ts; these only apply
 * to routes that don't (e.g. error pages).
 * No canonical here on purpose — a root canonical would be inherited by
 * every page and point them all at the homepage.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "shop from India",
    "ship from India",
    "package forwarding India",
    "virtual Indian address",
    "parcel consolidation India",
    "sourcing agent India",
    "Ganges",
  ],
  authors: [{ name: "Ganges", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: ogImagePath("Shop from India. Ship worldwide."), width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Gangesofficial",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [ogImagePath("Shop from India. Ship worldwide.")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <head>
        {/* Google tag (gtag.js) */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-W0MEZZ4N1K" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-W0MEZZ4N1K');
          `}
        </Script>
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased text-navy bg-white selection:bg-saffron selection:text-white overflow-x-hidden`}>
        <JsonLd data={organizationSchema()} />
        <Header />
        {children}
        <Footer />
        {/* One-tap WhatsApp access on every page of the site */}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
