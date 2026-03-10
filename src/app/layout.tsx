import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: {
    default: "Ganges | India Goes Global",
    template: "%s | Ganges",
  },
  description: "Bridging the gap between India's local marketplaces and international buyers. Shop from India, ship to the world.",
  keywords: ["India shopping", "International shipping", "Indian marketplaces", "Cross-border logistics", "Ganges"],
  authors: [{ name: "Ganges Team" }],
  creator: "Ganges Platform",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ganges-web.vercel.app",
    title: "Ganges | India Goes Global",
    description: "Shop from thousands of Indian stores and ship internationally with ease.",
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
    description: "The bridge between Indian artisans and the world.",
    images: ["/images/og-image.jpg"],
  },
};

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased text-navy bg-white selection:bg-saffron selection:text-white overflow-x-hidden`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
