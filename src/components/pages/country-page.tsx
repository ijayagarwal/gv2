/* eslint-disable @next/next/no-img-element -- flags are tiny third-party PNGs served at their exact size */
import Link from "next/link";
import {
    MapPin,
    ShoppingBag,
    Plane,
    Clock,
    ShieldCheck,
    ArrowRight,
    DollarSign,
    FileText,
} from "lucide-react";
import {
    COUNTRIES,
    INDIA_FLAG_URL,
    countryInSentence,
    flagAt,
    type CountryData,
} from "@/lib/country-data";
import type { CountryContent } from "@/content/countries";
import { FaqList } from "@/components/content/faq-list";
import { formatDate } from "@/components/blog/blog-ui";
import { LogoMarquee } from "@/components/logo-marquee";
import { SourcingBanner } from "@/components/sourcing-banner";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { DASHBOARD_MAINTENANCE, DASHBOARD_URL, DELIVERY_TIME, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface Guide {
    href: string;
    title: string;
}

/**
 * Shared template for every "Shop from India and ship to <country>" page.
 * Server component: only the WhatsApp button and logo marquee hydrate.
 */
export function CountryPage({
    country,
    content,
    guide,
}: {
    country: CountryData;
    /** Only the priority countries have their own content. */
    content?: CountryContent;
    guide?: Guide;
}) {
    const place = countryInSentence(country);

    return (
        <main className="min-h-screen bg-cream overflow-hidden">
            {/* 1. Hero Section */}
            <section data-cta-location="hero" className="relative pt-32 pb-20 px-6 md:px-12 bg-navy text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px]" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <div className="flex items-center justify-center gap-6 mb-8">
                        <div className="relative group">
                            <img
                                src={flagAt(INDIA_FLAG_URL, 160)}
                                alt="Flag of India"
                                width={144}
                                height={96}
                                className="h-16 md:h-24 w-auto rounded-lg shadow-2xl rotate-[-5deg] group-hover:rotate-0 transition-transform duration-500"
                            />
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">INDIA</div>
                        </div>
                        <ArrowRight className="w-8 h-8 text-saffron/50 animate-pulse" aria-hidden="true" />
                        <div className="relative group">
                            <img
                                src={flagAt(country.flagUrl, 160)}
                                alt={`Flag of ${place}`}
                                width={144}
                                height={96}
                                className="h-16 md:h-24 w-auto rounded-lg shadow-2xl rotate-[5deg] group-hover:rotate-0 transition-transform duration-500"
                            />
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">{country.name.toUpperCase()}</div>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
                        Shop from India <br />
                        <span className="text-white/60">and Ship to</span> <span className="text-saffron">{country.name}</span>
                    </h1>

                    {content ? (
                        <p className="text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed">{content.lead}</p>
                    ) : (
                        <p className="text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed">
                            We enable the <strong>Indian diaspora</strong> and international buyers in <strong>{place}</strong> to purchase anything from domestic marketplaces of India.
                            <br className="hidden md:block" />
                            Shop favorites from Myntra, Amazon.in, and Flipkart—we consolidate and ship to your doorstep.
                            <br className="hidden md:block" />
                            Not sold online? We are also your <strong>trusted sourcing agent in India</strong> — we source it, craft it to your spec, and ship it.
                        </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center">
                        {/* Same rule as the homepage: WhatsApp comes first while the dashboard is down. */}
                        <a
                            href={DASHBOARD_URL}
                            className={cn(
                                "inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full transition-all duration-300",
                                DASHBOARD_MAINTENANCE
                                    ? "order-2 bg-white/10 hover:bg-white/20 text-white font-medium border border-white/20 backdrop-blur-md"
                                    : "bg-saffron hover:bg-saffron-light text-navy font-bold shadow-lg hover:shadow-xl hover:scale-105",
                            )}
                        >
                            Get Your Free Indian Address <ArrowRight className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <WhatsAppButton message={WHATSAPP_MESSAGES.country(place)} size="lg" className={DASHBOARD_MAINTENANCE ? "order-1" : undefined}>
                            Chat on WhatsApp
                        </WhatsAppButton>
                    </div>
                </div>
            </section>

            {/* 2. Challenges Section */}
            {content ? (
                <OffersSection content={content} countryName={place} />
            ) : (
                <section className="py-20 px-6 md:px-12 bg-white">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">Challenges for Shoppers in {country.name}</h2>
                            <p className="text-navy/60">Shopping from India shouldn&apos;t be hard. Here is what we solve.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <ChallengeCard
                                icon={<MapPin className="text-red-500" />}
                                title="No Indian Address"
                                desc="Most Indian online stores only deliver locally. You need a local address to receive goods."
                            />
                            <ChallengeCard
                                icon={<DollarSign className="text-red-500" />}
                                title="Expensive Shipping"
                                desc={`Shipping individual items directly from stores to ${place} costs a fortune.`}
                            />
                            <ChallengeCard
                                icon={<FileText className="text-red-500" />}
                                title="Customs Hassle"
                                desc="Dealing with customs paperwork and clearance for every package is a nightmare."
                            />
                        </div>
                    </div>
                </section>
            )}

            {/* 3. Steps Section */}
            <section className="py-20 px-6 md:px-12 bg-navy/5">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy">How to Shop Your Favorites?</h2>
                    </div>

                    <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StepCard number="01" title="Get Address" desc="Sign up and get your FREE virtual Indian shipping address instantly." />
                        <StepCard number="02" title="Shop Online" desc="Shop from Amazon.in, Myntra, etc. and ship to your Ganges address." />
                        <StepCard number="03" title="We Receive" desc="We receive, inspect, and store your packages for up to 20 days FREE." />
                        <StepCard number="04" title="We Ship" desc={`We consolidate and ship to ${place} in ${DELIVERY_TIME}.`} />
                    </ol>
                </div>
            </section>

            {/* 4. Benefits Section */}
            <section className="py-20 px-6 md:px-12 bg-white relative">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-4">Why Choose Ganges?</h2>
                    <span className="text-saffron font-bold tracking-wider uppercase">Exclusive Benefits</span>
                </div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <BenefitItem icon={<ShoppingBag />} title="Consolidation" desc="Combine packages and pay for one shipment." />
                    <BenefitItem icon={<Clock />} title="20-Day Free Storage" desc="Store for free, shop at your pace." />
                    <BenefitItem icon={<Plane />} title="Fast Shipping" desc={`Global delivery in ${DELIVERY_TIME}.`} />
                    <BenefitItem icon={<MapPin />} title="Virtual Address" desc="Your own locker in India." />
                    <BenefitItem icon={<ShieldCheck />} title="Photo Updates" desc="See items before we ship." />
                    <BenefitItem icon={<DollarSign />} title="Low Rates" desc="Competitive international shipping rates." />
                </div>
            </section>

            {/* 4b. Sourcing Agent Service (shown higher up on the priority pages) */}
            {!content && <SourcingBanner countryName={place} />}

            {/* 4c. Customs summary and FAQs, or a link to the guide */}
            {content ? (
                <>
                    <CustomsSection content={content} countryName={place} guide={guide} />
                    <section className="py-20 px-6 md:px-12 bg-white" aria-labelledby="country-faq">
                        <div className="max-w-4xl mx-auto">
                            <h2 id="country-faq" className="text-3xl md:text-4xl font-serif font-bold text-navy mb-10 text-center">
                                Questions from buyers in {place}
                            </h2>
                            <FaqList items={content.faqs} tone="cream" />
                        </div>
                    </section>
                </>
            ) : (
                guide && (
                    <section className="pb-16 px-6 md:px-12 bg-cream">
                        <div className="max-w-7xl mx-auto">
                            <GuideLink guide={guide} countryName={place} />
                        </div>
                    </section>
                )
            )}

            {/* 5. Stores Marquee */}
            <LogoMarquee />

            {/* 6. Other Countries */}
            <section className="py-20 px-6 bg-navy text-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl font-bold mb-8 text-center">We Ship Globally</h2>
                    <ul className="flex flex-wrap justify-center gap-4">
                        {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
                            <li key={c.slug}>
                                <Link
                                    href={`/${c.slug}`}
                                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full text-sm transition-colors"
                                >
                                    <img
                                        src={flagAt(c.flagUrl, 40)}
                                        alt=""
                                        width={20}
                                        height={14}
                                        loading="lazy"
                                        className="w-5 h-auto rounded-sm object-cover"
                                    />
                                    Ship to {c.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </main>
    );
}

/** Country-specific offers, then the sourcing fee band. */
function OffersSection({ content, countryName }: { content: CountryContent; countryName: string }) {
    return (
        <>
            <section className="py-20 px-6 md:px-12 bg-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-12 text-center">{content.offersTitle}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {content.offers.map((offer) => (
                            <div key={offer.title} className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                                <h3 className="text-xl font-bold text-navy mb-3">{offer.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{offer.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <SourcingBanner countryName={countryName} />
        </>
    );
}

/** Short customs summary. The full rules stay in the guide. */
function CustomsSection({ content, countryName, guide }: { content: CountryContent; countryName: string; guide?: Guide }) {
    const { points, sources, checked } = content.customs;
    return (
        <section className="py-20 px-6 md:px-12 bg-cream" aria-labelledby="country-customs">
            <div className="max-w-7xl mx-auto">
                <h2 id="country-customs" className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
                    Customs in {countryName}: what to know first
                </h2>
                <p className="text-navy/70 max-w-3xl mb-10">
                    Duties and taxes are separate from our fee and from shipping. Rules change, so check the official source before a large order.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {points.map((point) => (
                        <div key={point.title} className="bg-white p-6 rounded-2xl border border-navy/10">
                            <h3 className="text-lg font-bold text-navy mb-2">{point.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{point.desc}</p>
                        </div>
                    ))}
                </div>
                {guide && <GuideLink guide={guide} countryName={countryName} />}
                <p className="mt-6 text-sm text-navy/70">
                    {sources.length > 1 ? "Sources" : "Source"} checked on <time dateTime={checked}>{formatDate(checked)}</time>:{" "}
                    {sources.map((source, i) => (
                        <span key={source.url}>
                            {i > 0 && "; "}
                            <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-saffron-dark">
                                {source.label}
                            </a>
                        </span>
                    ))}
                    .
                </p>
            </div>
        </section>
    );
}

function GuideLink({ guide, countryName }: { guide: Guide; countryName: string }) {
    return (
        <Link
            href={guide.href}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-navy/10 bg-white p-6 hover:border-saffron transition-colors"
        >
            <span>
                <span className="block text-sm text-navy/70">Customs, tax and restricted items for {countryName}</span>
                <span className="block font-bold text-navy group-hover:text-saffron-dark">{guide.title}</span>
            </span>
            <ArrowRight className="w-5 h-5 shrink-0 text-saffron" aria-hidden="true" />
        </Link>
    );
}

function ChallengeCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="mb-4 [&>svg]:w-10 [&>svg]:h-10 bg-white p-3 rounded-full inline-block shadow-sm" aria-hidden="true">{icon}</div>
            <h3 className="text-xl font-bold text-navy mb-2">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{desc}</p>
        </div>
    );
}

function StepCard({ number, title, desc }: { number: string; title: string; desc: string }) {
    return (
        <li className="bg-white p-6 rounded-xl border border-navy/10 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
            <span className="text-6xl font-bold text-navy/5 absolute -right-4 -top-4 group-hover:text-saffron/10 transition-colors" aria-hidden="true">{number}</span>
            <div className="relative z-10">
                <span className="block text-saffron text-sm font-bold">Step {number}</span>
                <h3 className="text-xl font-bold text-navy mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
            </div>
        </li>
    );
}

function BenefitItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-3 bg-saffron/10 text-saffron rounded-full [&>svg]:w-6 [&>svg]:h-6" aria-hidden="true">{icon}</div>
            <div>
                <h3 className="font-bold text-navy">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
            </div>
        </div>
    );
}
