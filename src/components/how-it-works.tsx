"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ShoppingBag, PackageCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
    {
        title: "Join Ganges to get your Indian shipping address",
        description: "Sign up in seconds and instantly receive your own verified locker address in India's logistics hub.",
        icon: MapPin,
    },
    {
        title: "Shop from Indian stores and ship to your India address",
        description: "Buy from Amazon India, Myntra, Flipkart, or local artisans. Use your Ganges address at checkout.",
        icon: ShoppingBag,
    },
    {
        title: "Combine packages and save up to 90% of your shipping cost",
        description: "We store your items for free for 30 days. Consolidate multiple purchases into one box to slash international shipping rates.",
        icon: PackageCheck,
    },
];

export function HowItWorks() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    return (
        <section className="py-16 sm:py-20 md:py-24 bg-navy relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-12 md:mb-20">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4">How Ganges Works</h2>
                    <div className="w-20 md:w-24 h-1 bg-saffron mx-auto rounded-full"></div>
                </div>

                <div ref={containerRef} className="relative flex flex-col gap-16 md:gap-32">
                    {/* Vertical Line — hidden on mobile (cards stack vertically), shown on md+ */}
                    <div className="hidden md:block absolute md:left-1/2 top-0 bottom-0 w-1 bg-white/10 md:transform md:-translate-x-1/2 rounded-full"></div>

                    {/* Active Fill Line */}
                    <motion.div
                        style={{ scaleY: scrollYProgress }}
                        className="hidden md:block absolute md:left-1/2 top-0 bottom-0 w-1 bg-saffron md:transform md:-translate-x-1/2 rounded-full origin-top"
                    />

                    {STEPS.map((step, index) => (
                        <TimelineItem
                            key={index}
                            step={step}
                            index={index}
                            total={STEPS.length}
                        />
                    ))}

                    {/* Final CTA Button embedded at end of timeline */}
                    <div className="relative z-10 flex justify-center pt-4 md:pt-8">
                        <Link href="https://dashboard.ganges.world" className="bg-saffron hover:bg-saffron-light text-navy font-bold py-4 px-8 sm:px-12 rounded-full text-base sm:text-lg shadow-lg hover:shadow-saffron/50 transition-all transform hover:-translate-y-1 inline-block w-full sm:w-auto text-center max-w-sm">
                            Sign Up Now, it&apos;s FREE
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

function TimelineItem({ step, index, total }: { step: any, index: number, total: number }) {
    const isEven = index % 2 === 0;

    return (
        <div className={cn(
            "relative flex flex-col items-center text-center md:items-start md:text-left md:flex-row md:gap-16",
            isEven ? "md:flex-row" : "md:flex-row-reverse"
        )}>
            {/* Icon: centered above on mobile, on the timeline center on md+ */}
            <div className="relative md:absolute md:left-1/2 md:transform md:-translate-x-1/2 flex items-center justify-center mb-5 md:mb-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-navy border-4 border-saffron rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.3)] z-20">
                    <step.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
            </div>

            {/* Content Card */}
            <div className={cn(
                "w-full md:w-1/2",
                isEven ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"
            )}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                >
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-white mb-3 font-semibold">
                        {step.title}
                    </h3>
                    <p className="text-gray-300 font-sans text-base sm:text-lg">
                        {step.description}
                    </p>
                </motion.div>
            </div>

            {/* Spacer for alignment */}
            <div className="hidden md:block w-1/2"></div>
        </div>
    );
}
