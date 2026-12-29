/**
 * Store landing pages: /shop-india/[slug]. Each page must carry store-specific,
 * useful content (what the store is good for, checkout quirks, restricted
 * categories, sale seasons). If a store can't get that, don't add it; a
 * template page with only the name swapped is a doorway page.
 *
 * `factCheck` lists claims about third-party stores the owner should re-check
 * periodically. It is internal and never rendered.
 */
import { FREE_STORAGE_DAYS } from "@/lib/site-config";
import { SHOP_INDIA_SLUGS, type ShopIndiaSlug } from "@/content/shop-india/slugs";

export const SHOP_INDIA_LAST_MODIFIED = "2026-12-08";

export interface StoreTip {
    title: string;
    text: string;
}

export interface ShopIndiaStore {
    slug: ShopIndiaSlug;
    name: string;
    /** Store's own domain, shown as text (we don't link out to avoid passing users away mid-funnel). */
    domain: string;
    /** One-line description of the store. */
    what: string;
    /** 40–60 word answer to "How do I buy from X and ship it abroad?" */
    answer: string;
    bestFor: string[];
    tips: StoreTip[];
    /** Store-category items that need care when shipping internationally. */
    watchOut: string[];
    /** Big recurring sales, when they're well known. */
    sales?: string;
    faq: { q: string; a: string }[];
    relatedPosts: string[];
    updated: string;
    factCheck: string[];
}

const ADDRESS_TIP: StoreTip = {
    title: "Use your full Ganges address, including the locker number",
    text: "Paste the address exactly as it appears in your Ganges dashboard. The locker number is how the warehouse matches a parcel to you; parcels without it can be delayed, charged a handling fee or returned.",
};

const STORAGE_TIP: StoreTip = {
    title: `Take your time: ${FREE_STORAGE_DAYS} days of free storage`,
    text: `Orders wait in the Ganges warehouse free for ${FREE_STORAGE_DAYS} days, so you can keep shopping (on this store and others) and ship everything together in one consolidated parcel.`,
};

export const SHOP_INDIA_STORES: ShopIndiaStore[] = [
    {
        slug: "amazon-india",
        name: "Amazon India",
        domain: "amazon.in",
        what: "Amazon's Indian marketplace, with a very large catalogue from Indian sellers: books, electronics, kitchen, home, groceries, beauty and fashion.",
        answer:
            "Sign up for a free Ganges Indian address, add it (with your locker number) as a delivery address on Amazon.in, and order as usual. Ganges receives the parcel in India, stores it free while you shop other stores, then consolidates everything and ships it to your door abroad.",
        bestFor: ["Books and stationery published in India", "Indian kitchenware: pressure cookers, tawas, steel utensils", "Puja items and home décor", "Packaged Indian snacks and spices (check your country's food rules)", "Indian-brand beauty and personal care"],
        tips: [
            ADDRESS_TIP,
            {
                title: "Check the delivery date with the warehouse PIN code",
                text: "Amazon.in shows delivery estimates by PIN code. Select your Ganges address before checkout so the date you see is for the warehouse, not a random Indian city.",
            },
            {
                title: "Prefer well-rated sellers and Amazon-fulfilled listings",
                text: "Amazon.in has many third-party sellers. Read the seller rating and recent reviews. If something is wrong, tell Ganges before the parcel ships; returns are only practical while it is still in India.",
            },
            {
                title: "Mind voltage and plugs on appliances",
                text: "India uses 230 V and Type C, D and M plugs. A mixer-grinder or kettle bought in India may need a converter or transformer in North America or Japan.",
            },
            STORAGE_TIP,
        ],
        watchOut: [
            "Electronics with lithium batteries: many can only ship when the battery is installed in the device. Check the prohibited items list.",
            "Liquids, perfumes, aerosols and nail polish are restricted on international air shipments.",
            "Food: most countries restrict meat, dairy, seeds and fresh produce. Packaged, sealed food is usually easier.",
            "Medicines and supplements may need a prescription or be banned at your destination.",
        ],
        sales: "Amazon.in's biggest annual sale is the Great Indian Festival, held around Diwali; Prime Day usually runs in July.",
        faq: [
            {
                q: "Does Amazon.in ship internationally?",
                a: "Amazon.in is built for delivery to Indian addresses, and most of its sellers ship only within India. A package forwarder such as Ganges gives you an Indian address, so you can order anything Amazon.in sells and have it shipped on to you abroad.",
            },
            {
                q: "Can I pay on Amazon.in with a foreign card?",
                a: "Some international cards work on Amazon.in and some are declined; it depends on the card issuer and the payment gateway. Try your card first. If it fails, use the Ganges Personal Shopper service from your dashboard and the team places the order for you.",
            },
            {
                q: "Can I combine Amazon.in orders with orders from other Indian stores?",
                a: `Yes. Send every order to your Ganges address. Parcels are stored free for ${FREE_STORAGE_DAYS} days, and Ganges consolidates them into one international shipment with one tracking number.`,
            },
        ],
        relatedPosts: ["proxy-shopping-india-guide", "how-international-shipping-from-india-is-priced", "ship-spices-food-from-india-rules"],
        updated: "2026-12-08",
        factCheck: ["Great Indian Festival / Prime Day timing", "Personal Shopper fee (not published)"],
    },
    {
        slug: "flipkart",
        name: "Flipkart",
        domain: "flipkart.com",
        what: "One of India's largest online marketplaces, strong in mobiles, electronics, appliances, fashion and home goods.",
        answer:
            "Create a Flipkart account, save your free Ganges Indian address (with locker number) as the delivery address, and place your order. Flipkart delivers to the Ganges warehouse in India; Ganges stores it free, consolidates it with your other orders and ships it to you abroad.",
        bestFor: ["Indian fashion and footwear brands", "Home furnishings: bedsheets, curtains, cushion covers", "Kitchen and dining", "Books", "Toys and baby products from Indian brands"],
        tips: [
            ADDRESS_TIP,
            {
                title: "Expect a mobile-number login",
                text: "Flipkart accounts are tied to a mobile number with OTP verification. If you can't verify with your own number, use the Ganges Personal Shopper service and the team orders for you.",
            },
            {
                title: "Look for the Flipkart Assured badge",
                text: "Assured listings have passed Flipkart's own quality and packaging checks and usually ship faster, which matters when you are consolidating orders against the free-storage window.",
            },
            {
                title: "Phones and laptops: check before you buy",
                text: "Indian-model phones may use different network bands from your country, and warranties are usually valid only in India. Lithium batteries also limit how electronics can be shipped.",
            },
            STORAGE_TIP,
        ],
        watchOut: [
            "Mobiles, laptops and power banks: battery shipping rules apply; loose power banks are commonly refused by air carriers.",
            "Large appliances and furniture: volumetric weight can make shipping cost more than the item.",
            "Cash on delivery isn't practical when you're abroad; pay online.",
        ],
        sales: "Flipkart's biggest annual sale is The Big Billion Days, held in the festive season before Diwali.",
        faq: [
            {
                q: "Does Flipkart deliver outside India?",
                a: "Flipkart delivers to Indian addresses. To receive a Flipkart order abroad, ship it to a package forwarder's Indian address, such as your free Ganges address, and the forwarder ships it on internationally.",
            },
            {
                q: "Do I need an Indian phone number for Flipkart?",
                a: "Flipkart uses mobile-number OTP verification for accounts. Some shoppers abroad can verify with their own number. If you can't, use the Ganges Personal Shopper service from your dashboard and the team places the order for you.",
            },
            {
                q: "Is it worth shipping big Flipkart items abroad?",
                a: "Often not. International shipping is charged on the greater of actual and volumetric weight, so bulky, light items such as furniture or large appliances can cost more to ship than to buy. Ask Ganges for an estimate first.",
            },
        ],
        relatedPosts: ["proxy-shopping-india-guide", "volumetric-weight-explained", "courier-vs-consolidation"],
        updated: "2026-12-08",
        factCheck: ["Flipkart login/OTP behaviour for non-Indian numbers", "Big Billion Days timing"],
    },
    {
        slug: "myntra",
        name: "Myntra",
        domain: "myntra.com",
        what: "India's leading online fashion store: Indian and international clothing, ethnic wear, footwear, accessories and beauty.",
        answer:
            "Save your free Ganges Indian address (with locker number) in your Myntra account and order as normal. Myntra delivers to the Ganges warehouse; Ganges photographs items on request, stores them free while you shop, then ships everything to you in one consolidated parcel.",
        bestFor: ["Kurtas, sarees, lehengas and other ethnic wear", "Indian designer and high-street labels", "Festive and wedding outfits", "Footwear and accessories"],
        tips: [
            ADDRESS_TIP,
            {
                title: "Use each brand's size chart, not your usual size",
                text: "Indian sizing differs between brands and from US/UK/EU sizes. Measure yourself and compare with the size chart on each product page; exchanges aren't practical once the parcel has left India.",
            },
            {
                title: "Ask for photos before it ships",
                text: "Colours on screen can differ from the fabric. Ganges can photograph each item on request so you can check colour and embroidery before your parcel leaves India.",
            },
            {
                title: "Order early for weddings and festivals",
                text: "Allow time for Myntra's delivery within India, consolidation and international transit. Shop several weeks before the event, not several days.",
            },
            STORAGE_TIP,
        ],
        watchOut: [
            "Perfumes and some beauty products are restricted on international air shipments.",
            "Heavy embellished outfits add weight; consolidating several orders keeps the cost per item down.",
        ],
        sales: "Myntra's biggest recurring sale is the End of Reason Sale (EORS), held several times a year.",
        faq: [
            {
                q: "Does Myntra ship internationally?",
                a: "Myntra delivers within India. To get Myntra orders abroad, use a package forwarder: order to your free Ganges Indian address and Ganges ships the parcel to your country.",
            },
            {
                q: "What if a Myntra outfit doesn't fit?",
                a: "Returns and exchanges with Myntra work from Indian addresses. Tell Ganges before your parcel ships and the team can return the item to Myntra from the warehouse. Once the parcel leaves India, a return is usually impractical, so check each brand's size chart first.",
            },
            {
                q: "Can I see my Myntra order before it's shipped abroad?",
                a: "Yes. On request, Ganges photographs each item in its warehouse so you can check colour, fabric and embroidery before your parcel leaves India.",
            },
        ],
        relatedPosts: ["indian-ethnic-wear-abroad", "indian-wedding-shopping-from-abroad", "proxy-shopping-india-guide"],
        updated: "2026-12-08",
        factCheck: ["EORS frequency"],
    },
    {
        slug: "nykaa",
        name: "Nykaa",
        domain: "nykaa.com",
        what: "India's best-known beauty and wellness store: makeup, skincare, haircare, fragrance and Ayurvedic brands.",
        answer:
            "Order on Nykaa using your free Ganges Indian address (with locker number) as the delivery address. Ganges receives and checks the parcel, stores it free and consolidates it with your other Indian orders. Beauty products have extra shipping rules, so check restricted items such as perfumes first.",
        bestFor: ["Indian and Ayurvedic skincare and haircare brands", "Makeup shades made for Indian skin tones", "Hair oils, kajal and other Indian beauty staples", "Gift sets"],
        tips: [
            ADDRESS_TIP,
            {
                title: "Check what can fly before you add to cart",
                text: "Perfumes, deodorant sprays, nail polish and other alcohol-based or aerosol products are classed as dangerous goods for air transport and are often refused. Creams, powders and oils in sealed packs are usually simpler.",
            },
            {
                title: "Check expiry dates and your country's cosmetics rules",
                text: "Shipping adds time, so order products with a long shelf life. Some countries restrict certain ingredients or require labelling; skin-lightening and medicated products get the most scrutiny.",
            },
            {
                title: "Liquids travel better consolidated and repacked",
                text: "Ganges repacks consolidated shipments to cut wasted space. Ask for liquids to be sealed and padded when you request consolidation.",
            },
            STORAGE_TIP,
        ],
        watchOut: [
            "Perfumes, body sprays and nail polish (flammable): usually restricted.",
            "Aerosol dry shampoos and hair sprays: restricted.",
            "Medicated or prescription skincare: may be banned at your destination.",
        ],
        sales: "Nykaa runs large seasonal sales, including its Pink Friday sale in November.",
        faq: [
            {
                q: "Can I ship Nykaa perfumes abroad?",
                a: "Usually not by air. Perfumes and body sprays contain alcohol and count as flammable dangerous goods, so international carriers commonly refuse them. Check the Ganges prohibited items list before you order fragrance.",
            },
            {
                q: "Does Nykaa ship internationally?",
                a: "Nykaa's main store delivers to Indian addresses. To buy its products from abroad, order to your free Ganges Indian address and Ganges forwards them to you, subject to the rules on restricted beauty products.",
            },
            {
                q: "Will customs stop Indian cosmetics?",
                a: "Ordinary cosmetics for personal use usually clear customs, but rules vary by country. Products with restricted ingredients, medicated claims or large quantities can be held. Check your country's import rules for cosmetics.",
            },
        ],
        relatedPosts: ["proxy-shopping-india-guide", "customs-duties-indian-goods-by-country", "send-diwali-gifts-from-india"],
        updated: "2026-12-08",
        factCheck: ["Pink Friday sale timing", "Does Nykaa offer any international delivery directly"],
    },
    {
        slug: "meesho",
        name: "Meesho",
        domain: "meesho.com",
        what: "A low-price marketplace of small Indian sellers, best known for affordable unbranded fashion, home and kitchen goods.",
        answer:
            "Add your free Ganges Indian address (with locker number) in the Meesho app or site and pay online when you order. Meesho sellers deliver to the Ganges warehouse, where items are checked, stored free and consolidated with your other orders before shipping abroad.",
        bestFor: ["Budget everyday kurtas, sarees and dupattas", "Artificial jewellery", "Home décor and kitchen accessories", "Kids' clothing"],
        tips: [
            ADDRESS_TIP,
            {
                title: "Pay online, not cash on delivery",
                text: "Meesho is popular for cash on delivery inside India, but when your parcel goes to a forwarder's warehouse there's no one to pay cash. Choose an online payment method at checkout.",
            },
            {
                title: "Judge quality from reviews and real photos",
                text: "Meesho sellers are mostly small businesses selling unbranded goods, so quality varies. Read ratings, look at customer photos, and ask Ganges to photograph items before they ship.",
            },
            {
                title: "Consolidate, because items are cheap but shipping isn't",
                text: "International shipping is charged by weight, so a single ₹300 item can cost more to ship than to buy. Bundle many Meesho orders, plus orders from other stores, into one parcel.",
            },
            STORAGE_TIP,
        ],
        watchOut: [
            "Very cheap electronics and chargers may lack safety certification for your country.",
            "Branded-looking goods at very low prices may be counterfeit, and customs can seize them.",
        ],
        faq: [
            {
                q: "Can I order from Meesho outside India?",
                a: "Meesho delivers only to Indian addresses. With a package forwarder such as Ganges you get an Indian address, order on Meesho with online payment, and Ganges ships your items abroad.",
            },
            {
                q: "Is Meesho cash on delivery possible from abroad?",
                a: "Not practically. Cash on delivery needs someone to pay the courier at the door, and parcels to a forwarder's warehouse should be prepaid. Pay online on Meesho when ordering to your Ganges address.",
            },
            {
                q: "Is it worth shipping cheap Meesho items internationally?",
                a: "It can be, if you consolidate. Shipping is priced by weight, so combine several Meesho orders with purchases from other stores into one parcel. That spreads the cost across many items.",
            },
        ],
        relatedPosts: ["courier-vs-consolidation", "indian-ethnic-wear-abroad", "proxy-shopping-india-guide"],
        updated: "2026-12-08",
        factCheck: ["Meesho online payment availability for international cards", "Whether Ganges accepts COD parcels (assumed no)", "Personal Shopper as fallback for Meesho payments"],
    },
    {
        slug: "ajio",
        name: "AJIO",
        domain: "ajio.com",
        what: "Reliance's online fashion store, mixing Indian labels, international brands and handcrafted collections.",
        answer:
            "Use your free Ganges Indian address (with locker number) as the delivery address on AJIO and order as usual. AJIO delivers to the Ganges warehouse in India; Ganges stores your order free, consolidates it with purchases from other stores and ships it to your door abroad.",
        bestFor: ["Indian and international fashion brands", "Handcrafted and artisan-made clothing collections", "Ethnic and fusion wear", "Footwear and bags"],
        tips: [
            ADDRESS_TIP,
            {
                title: "Check the size chart on every product",
                text: "Brands on AJIO use their own size charts. Measure and compare rather than relying on your usual size, because exchanges aren't practical once your parcel has left India.",
            },
            {
                title: "Ask for photos of handcrafted items",
                text: "Handwoven and hand-printed pieces vary slightly from the product photo. Ganges can photograph each item before it ships so you can confirm it's what you wanted.",
            },
            {
                title: "Plan around Indian sale seasons",
                text: "Indian fashion stores discount heavily during festive and end-of-season sales. With free storage you can buy during a sale and ship later with your other orders.",
            },
            STORAGE_TIP,
        ],
        watchOut: [
            "Leather and exotic materials can face import rules in some countries.",
            "Perfumes sold alongside fashion are restricted on air shipments.",
        ],
        faq: [
            {
                q: "Does AJIO deliver internationally?",
                a: "AJIO delivers to Indian addresses. To receive AJIO orders abroad, order to your free Ganges Indian address and Ganges ships them to your country, consolidated with your other Indian purchases.",
            },
            {
                q: "Can I return an AJIO order from abroad?",
                a: "AJIO returns are handled within India. Tell Ganges before your parcel ships and the team can send the item back to AJIO from the warehouse. Once the parcel leaves India, a return is usually impractical.",
            },
            {
                q: "How do I keep shipping costs down when buying AJIO clothes?",
                a: `Consolidate. Clothes are light, so several items ship efficiently together. Keep orders in the Ganges warehouse for up to ${FREE_STORAGE_DAYS} days free, then ship them all in one parcel.`,
            },
        ],
        relatedPosts: ["indian-ethnic-wear-abroad", "courier-vs-consolidation", "proxy-shopping-india-guide"],
        updated: "2026-12-08",
        factCheck: ["Whether AJIO offers any direct international delivery"],
    },
];

// Keep the slug list (used by the blog link checker) in sync with this file.
if (SHOP_INDIA_STORES.map((s) => s.slug).join() !== SHOP_INDIA_SLUGS.join()) {
    throw new Error("SHOP_INDIA_SLUGS and SHOP_INDIA_STORES are out of sync");
}

export function shopIndiaStore(slug: string) {
    return SHOP_INDIA_STORES.find((s) => s.slug === slug);
}
