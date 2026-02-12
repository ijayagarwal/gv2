"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Globe, Newspaper, Star, Zap, Briefcase } from "lucide-react";
import { GANGES_UPDATES, TRADE_INSIGHTS, NewsArticle } from "@/lib/news-data";

export default function NewsroomPage() {
    // Current Date for "Live" feel
    const [currentDate, setCurrentDate] = useState("");
    const [articles, setArticles] = useState<NewsArticle[]>([]);
    const [headlines, setHeadlines] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(6);

    const handleLoadMore = () => {
        setVisibleCount(prev => Math.min(prev + 6, articles.length));
    };

    useEffect(() => {
        // Set Date
        setCurrentDate(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));

        // Fetch News
        const fetchNews = async () => {
            try {
                const res = await fetch('/api/news');
                const data = await res.json();
                setArticles(data.articles);
                if (data.headlines) setHeadlines(data.headlines);
            } catch (err) {
                console.error("Failed to fetch news:", err);
                // State stays empty or could show error, but we have API fallback already so this is rare network fail
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    return (
        <main className="min-h-screen bg-white">

            {/* 1. Newsroom Hero */}
            <section className="bg-navy text-white pt-32 pb-20 px-6 md:px-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-saffron/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px]" />

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-saffron text-xs font-bold uppercase tracking-widest mb-6 border border-white/5">
                            Press & Updates
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">
                            Ganges Newsroom
                        </h1>
                        <p className="text-xl text-white/60 max-w-3xl mx-auto leading-relaxed font-light">
                            The latest updates from our network and global trade insights.
                            <br className="hidden md:block" />
                            Keeping you informed on the pulse of Indian logistics.
                        </p>
                    </motion.div>
                </div>
            </section>


            {/* 2. SECTION 1: Ganges Updates (Coming Soon) */}
            <section className="bg-[#0f172a] text-white py-24 px-6 md:px-12 relative border-t border-white/5 overflow-hidden">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-saffron/5 rounded-full blur-[150px] pointer-events-none" />

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-saffron text-xs font-bold uppercase tracking-widest mb-8">
                        <span className="w-2 h-2 rounded-full bg-saffron animate-pulse" />
                        In Development
                    </div>

                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                        Ganges Corporate Updates
                    </h2>

                    <p className="text-xl text-white/50 leading-relaxed mb-12 max-w-2xl mx-auto">
                        We are building a dedicated channel for our investors and community to track our journey.
                        The official Ganges transparency portal is launching soon.
                    </p>

                    <div className="relative inline-block group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-saffron to-red-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <button className="relative bg-[#0f172a] text-white font-bold py-4 px-10 rounded-xl border border-white/10 hover:border-saffron/50 transition-colors flex items-center gap-3">
                            Notify Me <ArrowRight className="w-4 h-4 text-saffron" />
                        </button>
                    </div>
                </div>
            </section>


            {/* 3. SECTION 2: Global Trade Insights (Editorial/Light Theme) */}
            <section className="bg-[#f8f9fa] text-navy py-24 px-6 md:px-12 overflow-hidden">
                <div className="max-w-[1920px] mx-auto">
                    <div className="flex items-center justify-center mb-16 text-center">
                        <div>
                            <div className="flex items-center justify-center gap-2 text-saffron mb-4">
                                <Globe className="w-5 h-5" />
                                <span className="font-bold uppercase tracking-widest text-sm">Global Outlook</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Indian Trade Insights</h2>
                            <p className="text-gray-500 max-w-2xl mx-auto">
                                Curated live news on export policies, market trends, and cross-border logistics.
                            </p>
                        </div>
                    </div>

                    {/* Live Ticker Bar */}
                    <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-16 flex flex-col md:flex-row items-center gap-6 overflow-hidden">
                        <div className="flex items-center gap-2 text-red-600 font-bold whitespace-nowrap shrink-0">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                            </span>
                            TRADE DESK LIVE
                        </div>
                        <div className="h-8 w-[1px] bg-gray-200 hidden md:block"></div>
                        <div className="flex-1 w-full overflow-hidden">
                            <div className="animate-marquee whitespace-nowrap flex items-center gap-12 text-sm font-medium text-navy/70">
                                {headlines.length > 0 ? (
                                    headlines.map((head, i) => (
                                        <span key={i} className="inline-block">
                                            {head}
                                        </span>
                                    ))
                                ) : (
                                    <span>Loading live headlines...</span>
                                )}
                            </div>
                        </div>
                        <div className="hidden md:block text-xs text-gray-400 font-medium whitespace-nowrap">
                            {currentDate || "Loading..."}
                        </div>
                    </div>

                    {loading ? (
                        // Skeleton Loading
                        <div className="flex gap-8 overflow-x-auto pb-8 px-6 no-scrollbar">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="min-w-[400px] h-[500px] bg-gray-200 rounded-3xl animate-pulse"></div>
                            ))}
                        </div>
                    ) : (
                        <div className="relative">
                            {/* Horizontal Scroll Container */}
                            <div className="flex gap-6 overflow-x-auto pb-12 px-6 md:px-12 snap-x snap-mandatory no-scrollbar">
                                {/* Featured Article as first tailored card */}
                                {articles.length > 0 && (
                                    <div className="snap-center shrink-0 w-[85vw] md:w-[600px]">
                                        <FeaturedInsight article={articles[0]} />
                                    </div>
                                )}

                                {/* Rest of articles */}
                                {articles.slice(1, visibleCount).map((article) => (
                                    <div key={article.id} className="snap-center shrink-0 w-[85vw] md:w-[400px]">
                                        <InsightCard article={article} />
                                    </div>
                                ))}

                                {/* Load More Card */}
                                {visibleCount < articles.length && (
                                    <div className="snap-center shrink-0 w-[200px] flex items-center justify-center">
                                        <button
                                            onClick={handleLoadMore}
                                            className="group flex flex-col items-center gap-4 text-navy hover:text-saffron transition-colors"
                                        >
                                            <div className="w-16 h-16 rounded-full border-2 border-navy/20 group-hover:border-saffron flex items-center justify-center transition-all">
                                                <ArrowRight className="w-6 h-6" />
                                            </div>
                                            <span className="font-bold text-sm tracking-widest uppercase">Load More</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* 4. Newsletter CTA */}
            <section className="bg-saffron py-20 px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <Newspaper className="w-12 h-12 text-navy mx-auto mb-6" />
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
                        Stay Ahead of the Curve
                    </h2>
                    <p className="text-navy/80 text-lg mb-8">
                        Get the latest Ganges updates and trade insights delivered directly to your inbox.
                    </p>
                    <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 px-6 py-4 rounded-full bg-white/90 border-0 text-navy placeholder:text-gray-400 focus:ring-2 focus:ring-navy outline-none"
                        />
                        <button className="bg-navy text-white font-bold py-4 px-8 rounded-full hover:bg-navy-light transition-colors">
                            Subscribe
                        </button>
                    </form>
                    <p className="text-navy/50 text-xs mt-4">We respect your privacy. Unsubscribe at any time.</p>
                </div>
            </section>

        </main>
    );
}


/* --- COMPONENTS --- */

function CompanyNewsCard({ article, index }: { article: NewsArticle, index: number }) {
    // Icons based on category
    const getIcon = (cat: string) => {
        if (cat === 'Milestone') return <Star className="w-3 h-3" />;
        if (cat === 'Feature') return <Zap className="w-3 h-3" />;
        if (cat === 'Service') return <Briefcase className="w-3 h-3" />;
        return <Star className="w-3 h-3" />;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col bg-white/5 border border-white/5 rounded-2xl overflow-hidden hover:bg-white/10 transition-colors cursor-pointer"
        >
            <div className="aspect-[4/3] relative overflow-hidden">
                <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-navy/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-saffron uppercase border border-white/10 flex items-center gap-1">
                    {getIcon(article.category)} {article.category}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-white/40 mb-3 font-medium">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-3 group-hover:text-saffron transition-colors leading-tight">
                    {article.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                </p>
                <div className="mt-auto pt-4 border-t border-white/5 text-xs font-bold text-saffron opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    Read Update <ArrowRight className="w-3 h-3" />
                </div>
            </div>
        </motion.div>
    );
}

function FeaturedInsight({ article }: { article: NewsArticle }) {
    return (
        <div className="group relative rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full flex flex-col">
            <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
                <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded-full text-xs font-bold text-white uppercase shadow-sm animate-pulse">
                    Breaking News
                </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-saffron text-sm font-bold uppercase tracking-wider mb-3">
                    <Globe className="w-4 h-4" />
                    {article.category}
                </div>
                <h3 className="text-3xl font-serif font-bold text-navy mb-4 leading-tight group-hover:text-saffron transition-colors">
                    {article.title}
                </h3>
                <p className="text-gray-500 text-lg mb-6 leading-relaxed line-clamp-2">
                    {article.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto border-t border-gray-100 pt-4">
                    <span className="text-sm font-bold text-navy/70">By {article.author}</span>
                    <span className="text-sm text-gray-400 font-medium">{article.readTime} • {article.date}</span>
                </div>
            </div>
        </div>
    )
}

function InsightCard({ article }: { article: NewsArticle }) {
    return (
        <div className="group flex flex-col h-full bg-white p-6 rounded-3xl border border-gray-100 hover:border-navy/20 transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden relative mb-6">
                <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-navy uppercase tracking-widest border border-gray-100 shadow-sm">
                    {article.category}
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-xs text-gray-400 font-medium mb-3">
                    <span>{article.date}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span className="text-saffron font-bold uppercase">{article.author}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-navy mb-3 group-hover:text-saffron transition-colors leading-tight line-clamp-3">
                    {article.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-6">
                    {article.excerpt}
                </p>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                    <span className="text-xs font-bold text-navy opacity-60 group-hover:opacity-100 transition-opacity">Read Analysis</span>
                    <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-navy group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </div>
    )
}
