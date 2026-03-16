export interface NewsArticle {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    category: "Milestone" | "Feature" | "Service" | "Market Trends" | "Policy Update" | "Industry Analysis" | "Finance" | "Logistics" | "Global Demand" | "Global Trade";
    imageUrl: string;
    readTime: string;
    author?: string;
    isBreaking?: boolean;
}

export const GANGES_UPDATES: NewsArticle[] = [];

export const TRADE_INSIGHTS: NewsArticle[] = [
    {
        id: "trade-1",
        title: "Historic Policy Shift: Budget 2026 Abolishes ₹10 Lakh Cap on Courier Exports",
        excerpt: "In a massive win for cross-border e-commerce, the Union Budget 2026-27 completely removed the ₹10 lakh value cap per consignment on courier exports. This allows Indian sellers, D2C brands, and artisans to seamlessly ship high-value orders directly to international buyers without the friction of traditional cargo routes.",
        date: "March 15, 2026",
        category: "Policy Update",
        imageUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Trade Desk",
        isBreaking: true
    },
    {
        id: "trade-2",
        title: "Government Unveils Simplified Return Framework for Global E-commerce",
        excerpt: "Addressing a major pain point for global online trade, a new risk-based customs framework has been introduced to streamline the 'Return to Origin' process. This digital facility automatically links returned goods with original export records, preventing returned parcels from being taxed as fresh imports.",
        date: "March 12, 2026",
        category: "Policy Update",
        imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8ae7c8c396?q=80&w=2070&auto=format&fit=crop",
        readTime: "3 min read",
        author: "Customs Watch"
    },
    {
        id: "trade-3",
        title: "NITI Aayog Projects India’s E-commerce Exports to Hit $300 Billion by 2030",
        excerpt: "Highlighting the explosive growth of digital trade, government think tank NITI Aayog estimates that India's e-commerce exports will scale rapidly to $300 billion by 2030. This expansion could see digital retail taking up to 30% of India's total merchandise exports.",
        date: "March 10, 2026",
        category: "Industry Analysis",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
        readTime: "5 min read",
        author: "Economy Insights"
    },
    {
        id: "trade-4",
        title: "Government Launches 'Niryat Disha' to Support First-Time Exporters",
        excerpt: "The newly launched Export Promotion Mission (EPM) features the 'Niryat Disha' scheme, explicitly designed to help MSMEs and first-time sellers crack the global market. It offers structural support for branding, packaging, and international compliance.",
        date: "March 08, 2026",
        category: "Policy Update",
        imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "MSME Updates"
    },
    {
        id: "trade-5",
        title: "RBI Streamlines Cross-Border Payments for E-commerce Platforms",
        excerpt: "The Reserve Bank of India’s new Payment Aggregator Cross Border (PA-CB) framework is making international transactions smoother. By setting clear rules for inward and outward flows, Indian merchants can expect faster, more predictable settlements from global buyers.",
        date: "March 05, 2026",
        category: "Finance",
        imageUrl: "https://images.unsplash.com/photo-1611974765270-ca1258634369?q=80&w=2064&auto=format&fit=crop",
        readTime: "3 min read",
        author: "Financial Review"
    },
    {
        id: "trade-6",
        title: "Surge in Diaspora Demand: Ethnic Wear & Organic Foods Top UAE Export List",
        excerpt: "The massive Indian expatriate population in the Gulf is driving unprecedented demand for authentic local products. Categories like traditional ethnic wear (sarees, lehengas), cold-pressed oils, organic pulses, and ready-to-eat local staples are seeing massive cross-border sales volumes.",
        date: "March 02, 2026",
        category: "Global Demand",
        imageUrl: "https://images.unsplash.com/photo-1583391733958-6c61cd31ef9d?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Market Trends"
    },
    {
        id: "trade-7",
        title: "Indian Handloom and Handicrafts See 25% Export Spike in Australian Markets",
        excerpt: "Riding the wave of the India-Australia trade agreement, Indian handicrafts and home decor exports to Australia surged past $4.3 billion. Global buyers are increasingly seeking out authentic, artisanal home goods crafted in India's local districts.",
        date: "February 28, 2026",
        category: "Global Demand",
        imageUrl: "https://images.unsplash.com/photo-1605814571932-28a1ce774fc7?q=80&w=2070&auto=format&fit=crop",
        readTime: "3 min read",
        author: "Artisan Watch"
    },
    {
        id: "trade-8",
        title: "Regional Snack Brands Successfully Adapt Authentic Flavors for the Global Shelf",
        excerpt: "Homegrown FMCG brands are finding massive success exporting directly to diaspora-heavy markets like the USA, UK, and Canada. By leveraging improved nitrogen-flushed packaging, local masalas and regional snacks are reaching global doorsteps with a 12-month shelf life.",
        date: "February 25, 2026",
        category: "Industry Analysis",
        imageUrl: "https://images.unsplash.com/photo-1596649283749-0cf38c4c3b53?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "FMCG Report"
    },
    {
        id: "trade-9",
        title: "Jewelry and Precious Stones Continue to Dominate as a Top Diaspora Purchase",
        excerpt: "Indian-cut diamonds and traditional jewelry remain a cornerstone of cross-border trade. Enhanced digital platforms are making it easier than ever for the international diaspora to purchase high-value heritage jewelry directly from local Indian craftsmen.",
        date: "February 22, 2026",
        category: "Global Demand",
        imageUrl: "https://images.unsplash.com/photo-1515562141207-7a8efcdf3470?q=80&w=2070&auto=format&fit=crop",
        readTime: "5 min read",
        author: "Luxury Markets"
    },
    {
        id: "trade-10",
        title: "Agri-Exports Pivot: Focus Shifts to High-Value Processed Foods",
        excerpt: "While traditional raw agricultural exports face global price fluctuations, there is a massive global uptick in demand for high-value processed Indian foods, premium spices, and specialty teas, opening lucrative doors for local food processing MSMEs.",
        date: "February 20, 2026",
        category: "Market Trends",
        imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Agri-Business"
    },
    {
        id: "trade-11",
        title: "India’s First E-Commerce Export Hubs Set to Launch, Revolutionizing Global Reach",
        excerpt: "India is rolling out dedicated e-commerce export hubs in major cities like Delhi, Bengaluru, and Mumbai. These hubs feature advanced self-sealing systems without standard customs bottlenecks, drastically cutting delivery times for global consumers.",
        date: "February 18, 2026",
        category: "Logistics",
        imageUrl: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2070&auto=format&fit=crop",
        readTime: "5 min read",
        author: "Supply Chain Today",
        isBreaking: true
    },
    {
        id: "trade-12",
        title: "National Logistics Costs Plunge to 8.9% of GDP, Boosting MSME Competitiveness",
        excerpt: "Driven by digital infrastructure like FASTag and dedicated freight corridors, India's logistics costs have dropped significantly. Cheaper domestic transit means local sellers can offer far more competitive international shipping rates to global buyers.",
        date: "February 15, 2026",
        category: "Logistics",
        imageUrl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop",
        readTime: "3 min read",
        author: "Economy Insights"
    },
    {
        id: "trade-13",
        title: "Trade Connect ePlatform Enters Phase II to Empower Exporters",
        excerpt: "The Directorate General of Foreign Trade (DGFT) is upgrading its Trade Connect ePlatform to provide small sellers with real-time trade analytics, dispute resolution, and intelligence reports from overseas markets, acting as a digital guide for global expansion.",
        date: "February 12, 2026",
        category: "Policy Update",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Trade Desk"
    },
    {
        id: "trade-14",
        title: "Global Delivery Giants Ramp Up Capacity for India's D2C Export Boom",
        excerpt: "Anticipating massive cross-border volumes, major logistics players are expanding their multi-client fulfillment facilities across Tier-2 and Tier-3 Indian cities, ensuring local products can be seamlessly plugged into international supply chains.",
        date: "February 10, 2026",
        category: "Logistics",
        imageUrl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Logistics Insider"
    },
    {
        id: "trade-15",
        title: "The Smartphone Boom: Record Tech Exports Feed Global E-commerce Participation",
        excerpt: "With India's smartphone exports hitting record billions, the underlying domestic tech ecosystem is stronger than ever. This infrastructure allows even the smallest local vendor to easily manage global storefronts directly from their mobile devices.",
        date: "February 08, 2026",
        category: "Market Trends",
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2080&auto=format&fit=crop",
        readTime: "3 min read",
        author: "Tech & Trade"
    },
    {
        id: "trade-16",
        title: "Commerce Ministry Outlines Strategy to Build Local Export Ecosystems",
        excerpt: "The government is urging corporate India to adopt Tier-3 and Tier-4 towns to build localized export ecosystems. This initiative aims to mentor local MSMEs, helping them upgrade from selling raw materials to exporting high-margin, branded products globally.",
        date: "February 05, 2026",
        category: "Policy Update",
        imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2032&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Economy Insights"
    },
    {
        id: "trade-17",
        title: "₹12,000 Crore Push Enables MSMEs to Transition to Organized Fulfillment",
        excerpt: "A massive capital injection from the latest Union Budget is easing working capital constraints for small sellers. This funding empowers local vendors to adopt digital inventory tools and formalize their operations for cross-border e-commerce.",
        date: "February 02, 2026",
        category: "Finance",
        imageUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop",
        readTime: "5 min read",
        author: "Financial Review"
    },
    {
        id: "trade-18",
        title: "D2C Brands Capitalize on Festive Sales by Targeting the 35 Million Strong Diaspora",
        excerpt: "Direct-to-Consumer brands in India are shifting their marketing focus during festive seasons like Diwali and Eid, directly targeting the purchasing power of the global Indian diaspora to drive unprecedented cross-border sales.",
        date: "January 28, 2026",
        category: "Global Demand",
        imageUrl: "https://images.unsplash.com/photo-1513264426554-18c39be49ee9?q=80&w=2070&auto=format&fit=crop",
        readTime: "4 min read",
        author: "Retail Weekly"
    },
    {
        id: "trade-19",
        title: "Major Push for 'One District One Product' (ODOP) to Tap International Audiences",
        excerpt: "The ODOP initiative is gaining global traction. By highlighting the unique, indigenous products of specific Indian districts—from Kanchipuram silk to Moradabad brass—the program is creating distinct brand identities that resonate deeply with international buyers.",
        date: "January 25, 2026",
        category: "Market Trends",
        imageUrl: "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?q=80&w=2083&auto=format&fit=crop",
        readTime: "5 min read",
        author: "Artisan Watch"
    },
    {
        id: "trade-20",
        title: "Textile Sector Bounces Back, Cementing Position in Global Fashion Supply",
        excerpt: "India's labor-intensive textile and readymade garment sector is experiencing a robust recovery. With a renewed focus on quality and global standards, local weavers and designers are perfectly positioned to meet the global diaspora's demand for Indian fashion.",
        date: "January 20, 2026",
        category: "Industry Analysis",
        imageUrl: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1972&auto=format&fit=crop",
        readTime: "3 min read",
        author: "Textile Today"
    }
];
