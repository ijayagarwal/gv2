"use client";

import { cn } from "@/lib/utils";

const LOGO_FILES = [
    "01_blinkit_logo.png",
    "02_zepto_logo.jpeg",
    "03_purplle_logo.jpeg",
    "04_zivame_logo.jpeg",
    "05_Ajio_logo.jpg",
    "06_amazon_logo.png",
    "07_flipkart_logo.jpeg",
    "08_firstcry_logo.png",
    "09_indiamart_logo.jpeg",
    "10_jiomart_logo.png",
    "11_meesho_logo.png",
    "12_myntra_logo.jpeg",
    "13_nykaa_logo.jpeg",
    "14_pepperfry_logo.png",
    "15_shopclues_logo.jpeg",
    "16_snapdeal_logo.png",
];

export function LogoMarquee() {
    // Split logos for variety if needed, or just allow full random mix
    // Here we just use the full list for both, maybe shuffled or offset
    const row1 = [...LOGO_FILES, ...LOGO_FILES, ...LOGO_FILES]; // Triple for safety
    const row2 = [[...LOGO_FILES].reverse(), ...LOGO_FILES, ...LOGO_FILES].flat(); // Reverse a COPY, not the original

    return (
        <section className="py-14 sm:py-16 md:py-20 bg-cream overflow-hidden w-full relative z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10 md:mb-12 text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-navy mb-4 leading-snug">
                    Shop from the thousands of store from India, without any hurdle
                </h2>
                <div className="w-14 md:w-16 h-1 bg-saffron mx-auto rounded-full"></div>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6 md:gap-8">
                {/* Row 1: Left */}
                <div className="relative w-full overflow-hidden">
                    {/* Gradient Masks */}
                    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none"></div>

                    <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-8 items-center">
                        {row1.map((logo, i) => (
                            <LogoCard key={`${logo}-${i}-1`} filename={logo} />
                        ))}
                    </div>
                </div>

                {/* Row 2: Right */}
                <div className="relative w-full overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none"></div>

                    <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused] gap-8 items-center">
                        {row2.map((logo, i) => (
                            <LogoCard key={`${logo}-${i}-2`} filename={logo} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function LogoCard({ filename }: { filename: string }) {
    return (
        <div className="h-14 sm:h-16 md:h-20 w-28 sm:w-32 md:w-48 bg-white shadow-sm border border-gray-100/50 rounded-lg flex items-center justify-center p-3 sm:p-4 transition-transform hover:scale-105 shrink-0">
            <img
                src={`/images/marketplaces/${filename}`}
                alt="Marketplace Logo"
                className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100"
            />
        </div>
    );
}
