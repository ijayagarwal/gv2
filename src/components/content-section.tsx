import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ContentSection() {
    return (
        <div className="relative z-10 bg-white">
            {/* Trust & Logistics Section */}
            <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
                <div className="text-center mb-10 sm:mb-12 md:mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-navy mb-4">Trust & Logistics</h2>
                    <div className="w-20 md:w-24 h-1 bg-saffron mx-auto rounded-full"></div>
                    <p className="mt-5 sm:mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto font-sans">
                        Connecting the finest Indian craftsmanship with the world&apos;s most demanding markets through a seamless, technology-driven supply chain.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8 mb-16 md:mb-24">
                    <FeatureCard
                        title="Sourced Locally"
                        description="Direct partnerships with 500+ master artisans across 12 states."
                    />
                    <FeatureCard
                        title="Verified Quality"
                        description="3-step quality assurance process ensuring international standards."
                    />
                    <FeatureCard
                        title="Global Delivery"
                        description="End-to-end logistics covering 50+ countries with real-time tracking."
                    />
                </div>

                {/* Global Hub Visual (Abstract) */}
                <div className="bg-navy rounded-2xl p-6 sm:p-8 md:p-12 text-center relative overflow-hidden text-white">
                    <div className="absolute inset-0 opacity-10 bg-[url('/images/Ganges_logo.png')] bg-center bg-no-repeat bg-contain transform scale-150"></div>
                    <div className="relative z-10">
                        <h3 className="text-2xl sm:text-3xl font-serif mb-4 sm:mb-6">Ready to Experience Ganges?</h3>
                        <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 font-light">Join the revolution of ethical, premium sourcing.</p>
                        <Link href="https://dashboard.ganges.world" className="bg-saffron hover:bg-saffron-light text-navy font-bold py-4 px-6 sm:px-8 rounded-full transition-all transform hover:scale-105 flex items-center justify-center gap-2 mx-auto inline-flex w-full sm:w-auto max-w-sm">
                            Explore Marketplace <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ title, description }: { title: string, description: string }) {
    return (
        <div className="p-6 sm:p-8 border border-gray-100 rounded-xl bg-cream hover:shadow-xl transition-shadow duration-300">
            <h4 className="text-xl sm:text-2xl font-serif text-navy mb-3 sm:mb-4 font-semibold">{title}</h4>
            <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed">{description}</p>
        </div>
    );
}
