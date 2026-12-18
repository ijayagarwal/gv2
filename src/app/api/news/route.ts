
import { NextResponse } from 'next/server';
import { TRADE_INSIGHTS } from '@/lib/news-data';

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_URL = 'https://newsapi.org/v2/everything';

/** The fields we read from a NewsAPI /v2/everything article. */
interface NewsApiArticle {
    title: string;
    description: string | null;
    content: string | null;
    publishedAt: string;
    urlToImage: string | null;
    source: { name: string };
}

export async function GET() {
    // 1. Fallback Mode: If no key, return high-quality mock data immediately.
    if (!NEWS_API_KEY) {
        console.log('API Route: No API Key found, returning mock data.');
        return NextResponse.json({ articles: TRADE_INSIGHTS, source: 'mock' });
    }

    try {
        const params = new URLSearchParams({
            q: '(India AND ("foreign trade" OR "exports" OR "imports" OR "free trade agreement" OR "bilateral trade" OR "logistics" OR "shipping" OR "supply chain" OR "customs duty")) NOT (crime OR murder OR death OR accident OR rape OR politics OR bollywood OR cricket OR movie OR actor OR election)',
            language: 'en',
            sortBy: 'publishedAt',
            pageSize: '20', // Fetch 20 items to allow for "Load More"
            apiKey: NEWS_API_KEY,
        });

        const response = await fetch(`${NEWS_API_URL}?${params.toString()}`, { next: { revalidate: 3600 } }); // Cache for 1 hour

        if (!response.ok) {
            throw new Error(`NewsAPI Error: ${response.statusText}`);
        }

        const data = await response.json();

        // Helper to guess category from title
        const getCategory = (text: string) => {
            const t = text.toLowerCase();
            if (t.includes('logistics') || t.includes('shipping') || t.includes('freight') || t.includes('container') || t.includes('port')) return 'Logistics';
            if (t.includes('bank') || t.includes('rbi') || t.includes('rupee') || t.includes('finance') || t.includes('tax') || t.includes('duty') || t.includes('economy')) return 'Finance';
            if (t.includes('agreement') || t.includes('deal') || t.includes('talks') || t.includes('policy') || t.includes('minister') || t.includes('govt')) return 'Policy Update';
            if (t.includes('export') || t.includes('import') || t.includes('trade')) return 'Market Trends';
            return 'Global Trade';
        };

        // Transform NewsAPI format to our internal NewsArticle format
        const articles = (data.articles as NewsApiArticle[]).map((item, index: number) => ({
            id: `live-${index}`,
            title: item.title,
            excerpt: item.description || item.content || "Click to read full story.",
            date: new Date(item.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            category: getCategory(item.title + " " + (item.description || "")),
            imageUrl: item.urlToImage || "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop", // Fallback image
            readTime: "4 min read", // Estimate
            author: item.source.name,
            isBreaking: index === 0 // Make the first one "Breaking"
        }));

        // Generate Ticker Headlines from the fetched articles - Clean format
        const headlines = articles.map((art) => `${art.title} •`);

        return NextResponse.json({ articles, headlines, source: 'api' });

    } catch (error) {
        console.error('API Route Error:', error);
        // 3. Error Fallback: Return mock data if API fails
        return NextResponse.json({ articles: TRADE_INSIGHTS, source: 'fallback' });
    }
}
