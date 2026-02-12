export interface NewsArticle {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    category: "Milestone" | "Feature" | "Service" | "Market Trends" | "Policy Update" | "Industry Analysis" | "Finance" | "Logistics" | "Global Trade";
    imageUrl: string;
    readTime: string;
    author?: string;
    isBreaking?: boolean;
}

export const GANGES_UPDATES: NewsArticle[] = [
    {
        id: "ganges-1",
        title: "Ganges Crosses 10,000 Active Users Milestone",
        excerpt: "A historic moment in our journey. We are now empowering a community of 10k+ global shoppers to access India's markets.",
        date: "February 12, 2026",
        category: "Milestone",
        imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop",
        readTime: "2 min read",
        isBreaking: true
    },
    {
        id: "ganges-2",
        title: "Introducing 'Smart Consolidation' AI",
        excerpt: "Our new AI engine automatically suggests the best packaging combinations to save you up to 40% more on shipping weights.",
        date: "February 05, 2026",
        category: "Feature",
        imageUrl: "https://images.unsplash.com/photo-1485827404703-89bd55ec42c5?q=80&w=2032&auto=format&fit=crop",
        readTime: "4 min read"
    },
    {
        id: "ganges-3",
        title: "New Service: Ganges Bulk Concierge",
        excerpt: "For businesses and heavy shoppers: Get a dedicated account manager to handle sourcing, negotiation, and bulk shipping logistics.",
        date: "January 20, 2026",
        category: "Service",
        imageUrl: "https://images.unsplash.com/photo-1664575602276-acd073f104c1?q=80&w=2070&auto=format&fit=crop",
        readTime: "3 min read"
    },
    {
        id: "ganges-4",
        title: "Expansion to Middle East & SE Asia",
        excerpt: "We have officially opened new logistics corridors to UAE, Saudi Arabia, Singapore, and Thailand with reduced transit times.",
        date: "January 01, 2026",
        category: "Milestone",
        imageUrl: "https://images.unsplash.com/photo-1512418490979-92798cec1380?q=80&w=2070&auto=format&fit=crop",
        readTime: "5 min read"
    }
];

export const TRADE_INSIGHTS: NewsArticle[] = [
    {
        id: "trade-1",
        title: "India-UK FTA: Final Round of Talks Scheduled",
        excerpt: "Negotiators aim to slash tariffs on textiles and leather goods, potentially boosting Indian exports by $1B annually.",
        date: "February 12, 2026",
        category: "Policy Update",
        imageUrl: "https://images.unsplash.com/photo-1526304640152-d4619684e484?q=80&w=2070&auto=format&fit=crop",
        readTime: "5 min read",
        author: "Global Trade Review",
        isBreaking: true
    },
    {
        id: "trade-2",
        title: "New 'Green Channel' for E-commerce Exports",
        excerpt: "Customs introduces a simplified clearance lane for consolidated shipments, reducing dwell time at airports by 40%.",
        date: "February 10, 2026",
        category: "Logistics",
        imageUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Logistics Insider"
    },
    {
        id: "trade-3",
        title: "Rupee Settlement Mechanism Gains Traction",
        excerpt: "More countries adopt INR for trade settlements, simplifying payment gateways for cross-border Indian merchants.",
        date: "February 08, 2026",
        category: "Finance",
        imageUrl: "https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=2064&auto=format&fit=crop",
        readTime: "6 min read",
        author: "Mint"
    },
    {
        id: "trade-4",
        title: "Container Freight Rates Stabilize on Asia-US Routes",
        excerpt: "After months of volatility, shipping lines announce steady rates for Q2, allowing exporters to plan inventory better.",
        date: "February 05, 2026",
        category: "Market Trends",
        imageUrl: "https://images.unsplash.com/photo-1494412574643-35d324698420?q=80&w=2064&auto=format&fit=crop",
        readTime: "3 min read",
        author: "Maritime Weekly"
    }
];
