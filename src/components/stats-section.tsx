"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

export function StatsSection() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // Counter setup
    const value = useMotionValue(0);
    const springValue = useSpring(value, { damping: 50, stiffness: 75 });

    useEffect(() => {
        if (isInView) {
            value.set(197);
        }
    }, [isInView, value]);

    return (
        <section className="relative py-20 sm:py-24 md:py-32 bg-navy overflow-hidden">
            {/* Texture Overlay */}
            <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none z-0"></div>

            {/* Background Effects: Abstract Logistics Network */}
            <div className="absolute inset-0 bg-[#1E2B58]">
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `linear-gradient(#F59E0B 1px, transparent 1px), linear-gradient(90deg, #F59E0B 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}>
                </div>

                {/* Radial Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_50%,#2A3C7A,transparent)] opacity-60"></div>

                {/* vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#121A36_100%)]"></div>
            </div>

            <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center text-white z-10">
                <div className="flex flex-col items-center justify-center gap-4">
                    {/* Animated Number */}
                    <div className="flex items-baseline">
                        <Counter value={springValue} />
                        <span className="text-3xl sm:text-4xl md:text-6xl font-bold text-saffron ml-1">+</span>
                    </div>

                    {/* Main Label */}
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white mt-2 font-light tracking-wide">
                        Parcels Delivered <span className="text-saffron italic">(B2B & B2C)</span>
                    </h2>

                    {/* Subtext */}
                    <p className="text-white/70 text-sm sm:text-base md:text-lg mt-4 font-sans max-w-2xl mx-auto leading-relaxed">
                        Since Ganges inception in late 2025, we&apos;ve been bridging India with the world, one parcel at a time.
                    </p>
                </div>
            </div>
        </section>
    );
}

function Counter({ value }: { value: any }) {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        return value.on("change", (latest: number) => {
            if (ref.current) {
                ref.current.textContent = Intl.NumberFormat("en-US").format(Math.floor(latest));
            }
        });
    }, [value]);

    return <span ref={ref} className="text-5xl sm:text-6xl md:text-8xl font-bold font-sans tabular-nums tracking-tight leading-none" />;
}
