"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useScroll, useTransform, motion, useMotionValueEvent, MotionValue } from "framer-motion";

const FRAME_COUNT = 240;
const FRAME_PATH = "/frames/ezgif-frame-";

export function HeroSection() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [interactionsEnabled, setInteractionsEnabled] = useState(true);

    // Connect scroll to frame index
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

    // Fade out initial overlay quickly
    const initialOverlayOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
    const initialOverlayY = useTransform(scrollYProgress, [0, 0.05], [0, -50]);

    // Disable interactions on overlay when scrolled
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        setInteractionsEnabled(latest < 0.05);
    });

    // Preload images with performance optimization
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];
        let isCancelled = false;

        // Helper to load a single image
        const loadFrame = (index: number) => {
            return new Promise<void>((resolve) => {
                const img = new Image();
                const frameNumber = (index + 1).toString().padStart(3, "0");
                img.src = `${FRAME_PATH}${frameNumber}.jpg`;
                img.onload = () => {
                    imgArray[index] = img;
                    loadedCount++;
                    if (loadedCount === FRAME_COUNT) setIsLoaded(true);
                    resolve();
                };
                img.onerror = () => resolve(); // Skip error frames but continue
            });
        };

        const loadAllFrames = async () => {
            // 1. Load first frame immediately for LCP
            await loadFrame(0);
            setImages([...imgArray]); // Show first frame asap

            // 2. Load the rest in chunks to avoid blocking main thread
            const chunkSize = 10;
            for (let i = 1; i < FRAME_COUNT; i += chunkSize) {
                if (isCancelled) return;

                const p = [];
                for (let j = i; j < i + chunkSize && j < FRAME_COUNT; j++) {
                    p.push(loadFrame(j));
                }
                await Promise.all(p);

                // Update state occasionally to show progress if needed, 
                // but here we just wait for final or let the loop fill the array ref
                // We don't trigger re-renders for every frame to save perf
            }
            setImages(imgArray);
        };

        loadAllFrames();

        return () => { isCancelled = true; };
    }, []);

    // Draw function
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        if (img && img.complete) {
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const imgRatio = img.width / img.height;
            const canvasRatio = canvasWidth / canvasHeight;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (imgRatio > canvasRatio) {
                drawHeight = canvasHeight;
                drawWidth = canvasHeight * imgRatio;
                offsetX = (canvasWidth - drawWidth) / 2;
                offsetY = 0;
            } else {
                drawWidth = canvasWidth;
                drawHeight = canvasWidth / imgRatio;
                offsetX = 0;
                offsetY = (canvasHeight - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
    };

    // Draw to canvas on scroll
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(latest) - 1));
        renderFrame(index);
    });

    // Initial Render & Resize
    useEffect(() => {
        if (images.length > 0) {
            requestAnimationFrame(() => renderFrame(0));
        }

        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Redraw current frame (approximate based on scroll)
                const currentScroll = frameIndex.get();
                const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(currentScroll) - 1));
                renderFrame(index);
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Init size

        return () => window.removeEventListener("resize", handleResize);
    }, [images, frameIndex]);

    return (
        <div ref={containerRef} className="relative h-[600vh] bg-navy">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />

                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-navy/30 via-transparent to-navy/60 pointer-events-none" />

                {/* 1. INITIAL HERO MESSAGE (Visible on Load) */}
                <motion.div
                    style={{ opacity: initialOverlayOpacity, y: initialOverlayY }}
                    className={`absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-6 ${interactionsEnabled ? 'pointer-events-auto' : 'pointer-events-none'}`}
                >
                    <div className="max-w-5xl mx-auto space-y-8">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.1] tracking-tight drop-shadow-2xl"
                        >
                            Shop India. <br />
                            <span className="text-saffron italic">Ship Globally.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.6 }}
                            className="text-lg md:text-2xl text-white/90 font-sans max-w-3xl mx-auto leading-relaxed font-light"
                        >
                            Enabling <strong>35 million+</strong> Indian diaspora and international buyers to purchase anything from local marketplaces of India.
                            <span className="block mt-2 text-white/70 text-base md:text-xl">Whether single orders or bulk — we deliver authenticity to your doorstep.</span>
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1 }}
                        >
                            <Link
                                href="https://dashboard.ganges.world"
                                className="group inline-flex items-center gap-3 bg-saffron hover:bg-saffron-light text-navy text-lg md:text-xl font-bold py-4 px-10 rounded-full shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_50px_rgba(245,158,11,0.5)] transition-all duration-300 hover:-translate-y-1"
                            >
                                Start Global Shopping <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2, duration: 1 }}
                        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
                    >
                        <span className="text-sm font-medium tracking-widest uppercase">Scroll to Explore</span>
                        <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
                    </motion.div>
                </motion.div>


                {/* 2. SCROLL NARRATIVE (Visible on Scroll) - Z-Index lower than initial overlay */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
                    {/* Text Segments - Opacity controlled by scroll ranges */}
                    <ScrollText y={scrollYProgress} range={[0.10, 0.20]} text="Sourced from the heart of India’s local marketplaces." />
                    <ScrollText y={scrollYProgress} range={[0.30, 0.40]} text="Empowering local artisans with global visibility." />
                    <ScrollText y={scrollYProgress} range={[0.60, 0.70]} text="Delivering heritage and quality to international doorsteps." />
                </div>

                {/* Loading Indicator */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-navy z-50 text-white font-sans transition-opacity duration-1000" style={{ opacity: isLoaded ? 0 : 1 }}>
                        <div className="animate-pulse flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-saffron border-t-transparent rounded-full animate-spin" />
                            <span className="tracking-widest uppercase text-sm font-bold">Loading Experience...</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function ScrollText({ y, range, text }: { y: MotionValue<number>, range: [number, number], text: string }) {
    const opacity = useTransform(y, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [0, 1, 1, 0]);
    const yVal = useTransform(y, [range[0], range[1]], [50, -50]);

    return (
        <motion.div style={{ opacity, y: yVal }} className="absolute text-center max-w-4xl px-4">
            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight drop-shadow-lg">
                {text}
            </h2>
        </motion.div>
    );
}
