"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
    {
        id: 1,
        text: "I was searching for the book 'Co-Intelligence Revolution' by Venkat Ramaswamy, a fellow IIT Madras alumnus. It wasn't available on Amazon.com until February 2026, but Ganges made it possible for me to get it in October - within just 10 days of placing my order! The service was incredibly fast and reliable.",
        name: "Viswa Reddy",
        role: "Product Manager at Jio",
        location: "New Jersey, USA",
        extra: "IIT Madras Alumnus",
    },
    {
        id: 2,
        text: "100% legit. Awesome experience. Great communication throughout the entire process. I used their personal shopping service which made things so easy. I honestly cannot believe how quickly my package arrived from India. Will definitely be using you again.",
        name: "Jason Cotter",
        role: null,
        location: "United States of America",
        extra: null,
    },
    {
        id: 3,
        text: "Best quality service! I received my parcel to Australia within 5 days which is earlier than expected. The packaging was good, amazing customer service, no extra charges, and affordable shipping rates. Thank you Ganges!",
        name: "Roveena Chalsi",
        role: null,
        location: "Australia",
        extra: null,
    },
    {
        id: 4,
        text: "They are top notch company, and I can't wait to get more packages , I'm very very happy that I get to know Ganges",
        name: "Vincenzo M.",
        role: null,
        location: "Italy",
        extra: null,
    },
    {
        id: 5,
        text: "I am very eager and confident to recommend Ganges to those of you living in Saudi Arabia, the company is very reliable, honest , and convenient , If i have to rate Ganges , its 10/10 for me.",
        name: "MJ",
        role: null,
        location: "Saudi Arabia",
        extra: null,
    }
];

export function TestimonialsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // Auto-play logic
    useEffect(() => {
        if (isHovered) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isHovered]);

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, []);

    const handlePrev = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    }, []);

    const getCardStyle = (index: number) => {
        // Calculate relative position to active index
        const total = TESTIMONIALS.length;
        // Adjust index to make it relative to active (0 being active)
        // We want to find the shortest distance in the circle
        let diff = (index - activeIndex) % total;
        if (diff < -Math.floor(total / 2)) diff += total;
        if (diff > Math.floor(total / 2)) diff -= total;

        // Determine visual state based on diff
        if (diff === 0) {
            // Active Card
            return {
                x: 0,
                scale: 1,
                zIndex: 50,
                opacity: 1,
                bg: "bg-navy",
                text: "text-white",
                subtext: "text-white/70",
                accent: "text-saffron"
            };
        } else if (diff === 1 || diff === -4) {
            // Next Card (Right)
            return {
                x: 100, // Move right
                scale: 0.85,
                zIndex: 40,
                opacity: 0.6,
                bg: "bg-white",
                text: "text-navy",
                subtext: "text-navy/60",
                accent: "text-saffron/70"
            };
        } else if (diff === -1 || diff === 4) {
            // Prev Card (Left)
            return {
                x: -100, // Move left
                scale: 0.85,
                zIndex: 40,
                opacity: 0.6,
                bg: "bg-white",
                text: "text-navy",
                subtext: "text-navy/60",
                accent: "text-saffron/70"
            };
        } else {
            // Hidden cards (further back)
            return {
                x: diff > 0 ? 200 : -200,
                scale: 0.7,
                zIndex: 10,
                opacity: 0,
                bg: "bg-white",
                text: "text-navy",
                subtext: "text-navy/60",
                accent: "text-saffron/70"
            };
        }
    };

    return (
        <section className="py-16 sm:py-20 md:py-24 bg-cream relative overflow-hidden flex flex-col items-center min-h-[640px] sm:min-h-[700px]">
            {/* Texture Overlay */}
            <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 sm:mb-16 w-full z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl sm:text-4xl md:text-5xl font-serif text-navy mb-4 relative inline-block"
                >
                    Trusted Globally
                    <span className="absolute -bottom-2 left-0 w-full h-1 bg-saffron rounded-full"></span>
                </motion.h2>
            </div>

            {/* 3D Carousel Container */}
            <div
                className="relative w-full max-w-5xl h-[480px] sm:h-[440px] md:h-[400px] flex items-center justify-center px-4"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {TESTIMONIALS.map((testimonial, index) => {
                    const style = getCardStyle(index);
                    const isActive = index === activeIndex;

                    return (
                        <motion.div
                            key={testimonial.id}
                            initial={false}
                            animate={{
                                x: `${style.x}%`, // Use percentage for responsive shifting
                                scale: style.scale,
                                zIndex: style.zIndex,
                                opacity: style.opacity,
                            }}
                            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                            className={cn(
                                "absolute w-[88vw] max-w-[420px] sm:w-[400px] md:w-[500px] p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl border flex flex-col items-center text-center cursor-pointer",
                                style.bg,
                                isActive
                                    ? "border-saffron/30 testimonial-card-active"
                                    : "border-gray-100"
                            )}
                            onClick={() => setActiveIndex(index)}
                        >
                            <Quote className={cn("w-8 h-8 sm:w-10 sm:h-10 mb-4 sm:mb-6 fill-current", style.accent)} />

                            <p className={cn("font-serif text-sm sm:text-base md:text-xl italic leading-relaxed mb-4 sm:mb-6 line-clamp-6 md:line-clamp-none", style.text)}>
                                "{testimonial.text}"
                            </p>

                            <div className="mt-auto">
                                <h4 className={cn("font-bold text-base sm:text-lg", style.text)}>{testimonial.name}</h4>
                                {testimonial.role && <p className={cn("font-medium text-sm mt-1", style.accent)}>{testimonial.role}</p>}
                                <p className={cn("text-xs mt-1", style.subtext)}>{testimonial.location}</p>
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mt-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={cn("w-4 h-4 fill-current", style.accent)} />
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Navigation Controls */}
            <div className="flex gap-4 mt-12 z-20">
                <button
                    onClick={handlePrev}
                    className="p-3 rounded-full bg-white border border-gray-200 shadow-lg text-navy hover:bg-navy hover:text-white transition-all duration-300"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="flex gap-2 items-center px-4">
                    {TESTIMONIALS.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={cn(
                                "w-2 h-2 rounded-full transition-all duration-300",
                                index === activeIndex ? "w-6 bg-navy" : "bg-gray-300 hover:bg-gray-400"
                            )}
                        />
                    ))}
                </div>
                <button
                    onClick={handleNext}
                    className="p-3 rounded-full bg-white border border-gray-200 shadow-lg text-navy hover:bg-navy hover:text-white transition-all duration-300"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>
        </section>
    );
}
