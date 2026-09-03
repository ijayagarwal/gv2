"use client";

import { cn } from "@/lib/utils";

const OFFERS = [
    "❤️ from India to the World",
    "Save up to 80% on International Shipping",
    "Your Trusted Sourcing Agent in India",
    "Shop Single Items or Bulk B2B",
    "Custom-Crafted Products, Made to Your Spec",
    "30-Day Free Storage in Our India Warehouse",
    "WhatsApp Us: +91 82098 93843",
    "Festive Discounts Now Live!",
];

export function NotificationBar() {
    return (
        <div className="bg-saffron text-navy py-1.5 overflow-hidden relative z-40">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {[...OFFERS, ...OFFERS, ...OFFERS, ...OFFERS].map((offer, i) => (
                    <div key={i} className="flex items-center mx-6 gap-2">
                        <span className="font-sans font-bold text-xs md:text-sm tracking-wide uppercase whitespace-nowrap">
                            {offer}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-navy/30"></span>
                    </div>
                ))}
            </div>
        </div>
    );
}
