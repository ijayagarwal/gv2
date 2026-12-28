"use client";



const OFFERS = [
    "❤️ from India to the World",
    "Combine Parcels, Pay for One Shipment",
    "Your Trusted Sourcing Agent in India",
    "Shop Single Items or Bulk B2B",
    "Custom-Crafted Products, Made to Your Spec",
    "20-Day Free Storage in Our India Warehouse",
    "WhatsApp Us: +91 82098 93843",
    "Festive Discounts Now Live!",
];

export function NotificationBar() {
    return (
        <div className="bg-saffron text-navy py-1.5 overflow-hidden relative z-40">
            <div className="flex w-max min-w-[200%] animate-marquee [animation-duration:20s] hover:[animation-play-state:paused] motion-reduce:animate-none">
                <OfferList />
                {/* The animation needs a second copy to loop. It is only for the eye. */}
                <OfferList repeat />
            </div>
        </div>
    );
}

/** One copy fills at least the screen width (half the track), so the loop has no gap on wide screens. */
function OfferList({ repeat = false }: { repeat?: boolean }) {
    return (
        <ul className="flex shrink-0 grow basis-1/2 justify-around" aria-hidden={repeat || undefined}>
            {OFFERS.map((offer) => (
                <li key={offer} className="flex items-center mx-6 gap-2">
                    <span className="font-sans font-bold text-xs md:text-sm tracking-wide uppercase whitespace-nowrap">
                        {offer}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-navy/30" aria-hidden="true"></span>
                </li>
            ))}
        </ul>
    );
}
