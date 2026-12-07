import Image from "next/image";

const MARKETPLACES = [
    { file: "01_blinkit_logo.png", name: "Blinkit" },
    { file: "02_zepto_logo.jpeg", name: "Zepto" },
    { file: "03_purplle_logo.jpeg", name: "Purplle" },
    { file: "04_zivame_logo.jpeg", name: "Zivame" },
    { file: "05_Ajio_logo.jpg", name: "AJIO" },
    { file: "06_amazon_logo.png", name: "Amazon India" },
    { file: "07_flipkart_logo.jpeg", name: "Flipkart" },
    { file: "08_firstcry_logo.png", name: "FirstCry" },
    { file: "09_indiamart_logo.jpeg", name: "IndiaMART" },
    { file: "10_jiomart_logo.png", name: "JioMart" },
    { file: "11_meesho_logo.png", name: "Meesho" },
    { file: "12_myntra_logo.jpeg", name: "Myntra" },
    { file: "13_nykaa_logo.jpeg", name: "Nykaa" },
    { file: "14_pepperfry_logo.png", name: "Pepperfry" },
    { file: "15_shopclues_logo.jpeg", name: "ShopClues" },
    { file: "16_snapdeal_logo.png", name: "Snapdeal" },
];

type Marketplace = (typeof MARKETPLACES)[number];

/**
 * Two scrolling rows of Indian marketplace logos.
 *
 * The CSS animation scrolls each track by exactly 50%, so a track holds two
 * identical copies. Only the first copy of row 1 is exposed to screen readers
 * and crawlers (16 logos with real names); the visual repeats are aria-hidden
 * with empty alt text. No client JS needed.
 */
export function LogoMarquee() {
    const reversed = [...MARKETPLACES].reverse();

    return (
        <section className="py-14 sm:py-16 md:py-20 bg-cream overflow-hidden w-full relative z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-10 md:mb-12 text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-navy mb-4 leading-snug">
                    Shop from thousands of Indian stores, without any hurdles
                </h2>
                <div className="w-14 md:w-16 h-1 bg-saffron mx-auto rounded-full"></div>
            </div>

            <div className="flex flex-col gap-5 sm:gap-6 md:gap-8">
                <MarqueeRow
                    logos={MARKETPLACES}
                    animation="animate-marquee"
                    label="Indian marketplaces you can shop with Ganges"
                />
                <MarqueeRow logos={reversed} animation="animate-marquee-reverse" />
            </div>
        </section>
    );
}

function MarqueeRow({
    logos,
    animation,
    label,
}: {
    logos: readonly Marketplace[];
    animation: string;
    /** When set, the first copy is announced as a list; otherwise the whole row is decorative. */
    label?: string;
}) {
    return (
        <div className="relative w-full overflow-hidden" aria-hidden={label ? undefined : true}>
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none"></div>

            <div className={`flex w-max ${animation} hover:[animation-play-state:paused] motion-reduce:animate-none`}>
                <ul className="flex gap-8 items-center pr-8" aria-label={label}>
                    {logos.map((logo) => (
                        <LogoCard key={logo.file} logo={logo} decorative={!label} />
                    ))}
                </ul>
                <ul className="flex gap-8 items-center pr-8" aria-hidden="true">
                    {logos.map((logo) => (
                        <LogoCard key={logo.file} logo={logo} decorative />
                    ))}
                </ul>
            </div>
        </div>
    );
}

function LogoCard({ logo, decorative }: { logo: Marketplace; decorative: boolean }) {
    return (
        <li className="h-14 sm:h-16 md:h-20 w-28 sm:w-32 md:w-48 bg-white shadow-sm border border-gray-100/50 rounded-lg flex items-center justify-center p-3 sm:p-4 transition-transform hover:scale-105 shrink-0">
            <Image
                src={`/images/marketplaces/${logo.file}`}
                alt={decorative ? "" : `${logo.name} logo`}
                width={160}
                height={64}
                className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100"
            />
        </li>
    );
}
