"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent, MotionValue } from "framer-motion";

const FRAME_COUNT = 240;
const FRAME_PATH = "/frames/ezgif-frame-";

export function HeroSection() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Connect scroll to frame index
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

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

                {/* Overlay Content */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
                    {/* Text Segments - Opacity controlled by scroll ranges */}
                    <ScrollText y={scrollYProgress} range={[0.05, 0.15]} text="Sourced from the heart of India’s local marketplaces." />
                    <ScrollText y={scrollYProgress} range={[0.25, 0.35]} text="Empowering local artisans with global visibility." />
                    <ScrollText y={scrollYProgress} range={[0.55, 0.65]} text="Delivering heritage and quality to international doorsteps." />


                </div>

                {/* Loading Indicator */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-navy z-50 text-white font-sans transition-opacity duration-1000" style={{ opacity: isLoaded ? 0 : 1 }}>
                        <div className="animate-pulse">Loading Experience...</div>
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
