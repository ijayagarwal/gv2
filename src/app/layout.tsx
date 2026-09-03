import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ganges-web.vercel.app"),
  title: {
    default: "Ganges | India Goes Global",
    template: "%s | Ganges",
  },
  description: "Bridging the gap between India's local marketplaces and international buyers. Shop from India, ship to the world — and use us as your trusted sourcing agent in India for anything you need made or found.",
  keywords: [
    "India shopping",
    "International shipping",
    "Indian marketplaces",
    "Cross-border logistics",
    "India sourcing agent",
    "Sourcing from India",
    "Custom manufacturing India",
    "Ganges",
  ],
  authors: [{ name: "Ganges Team" }],
  creator: "Ganges Platform",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ganges-web.vercel.app",
    title: "Ganges | India Goes Global",
    description: "Shop from thousands of Indian stores and ship internationally with ease — or let our sourcing agents find and craft any product you need in India.",
    siteName: "Ganges",
    images: [
      {
        url: "/images/og-image.jpg", // Needs to be added or handled
        width: 1200,
        height: 630,
        alt: "Ganges Platform Hero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganges | India Goes Global",
    description: "The bridge between Indian artisans and the world. Proxy shopping and trusted sourcing from India.",
    images: ["/images/og-image.jpg"],
  },
};

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";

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
        <Header />
        {children}
        <Footer />
        {/* One-tap WhatsApp access on every page of the site */}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
