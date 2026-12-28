/**
 * Extra content for the five priority country pages. The country page sells
 * the service; the blog guide (/blog/ship-from-india-to-<slug>-guide) explains
 * customs in full, so keep the customs part here short.
 *
 * Rules: only owner-confirmed service facts, and only customs facts read on
 * the linked source on the `checked` date. No duty rates or shipping prices:
 * they change by product and are given in the quote.
 */
import type { FaqItem } from "@/content/faqs";
import {
    DELIVERY_TIME,
    FREE_STORAGE_DAYS,
    SOURCING_FEE_FIRST_ORDER as FIRST,
    SOURCING_FEE_REPEAT_ORDER as REPEAT,
} from "@/lib/site-config";

export interface CountryContent {
    title: string;
    description: string;
    /** Hero paragraph. */
    lead: string;
    offersTitle: string;
    offers: { title: string; desc: string }[];
    customs: {
        /** Date the sources below were last opened, YYYY-MM-DD. */
        checked: string;
        points: { title: string; desc: string }[];
        sources: { label: string; url: string }[];
    };
    faqs: FaqItem[];
}

const PROHIBITED = { href: "/prohibited-items", label: "See what we cannot ship" };
const SOURCING = { href: "/sourcing", label: "See how sourcing works" };
const guide = (slug: string, label: string) => ({ href: `/blog/ship-from-india-to-${slug}-guide`, label });

export const COUNTRY_CONTENT: Record<string, CountryContent> = {
    usa: {
        title: "Ship from India to the USA: Sourcing & Shopping | Ganges",
        description: `Your sourcing agent in India for the USA. We find makers, check the goods and ship to your door. Fee: ${FIRST}% on your first order. Or shop any Indian store.`,
        lead: "Tell us what you need from India and we find it, check it and ship it to your door in the USA. You can also shop any Indian store yourself with a free Indian address.",
        offersTitle: "What we can do for buyers in the USA",
        offers: [
            {
                title: "Stock for your shop or brand",
                desc: "Clothing, home textiles, handicrafts or your own private label. Send a photo or a spec, and we find the maker and get you a quote.",
            },
            {
                title: "Wedding and event orders",
                desc: "Outfits, favors and decor often come from several sellers. We buy from each one, check the pieces and send them together.",
            },
            {
                title: "Shopping from Indian stores",
                desc: `Order from Amazon.in, Myntra or Flipkart to your Indian address. We store parcels free for ${FREE_STORAGE_DAYS} days and combine them into one shipment.`,
            },
        ],
        customs: {
            checked: "2026-12-28",
            points: [
                {
                    title: "The US$800 duty-free limit is suspended",
                    desc: "Low-value parcels from every country now pay the duty that applies to the product. Plan for duty even on a small order.",
                },
                {
                    title: "Small gifts are an exception",
                    desc: "US customs still exempts genuine gifts worth US$100 or less. Goods you bought for yourself are not gifts.",
                },
                {
                    title: "Indian goods pay an extra 10%",
                    desc: "This is on top of the normal duty for the product. Some brass and copper household items pay 50% instead. Check the rate before you order.",
                },
            ],
            sources: [
                {
                    label: "US Customs and Border Protection: low-value shipment rules (24 June 2026)",
                    url: "https://www.cbp.gov/newsroom/national-media-release/cbp-modernizes-low-value-shipment-processing",
                },
                {
                    label: "Federal Register: extra 10% duty on goods from India (28 July 2026)",
                    url: "https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm",
                },
                {
                    label: "Federal Register: metal tariff lists",
                    url: "https://public-inspection.federalregister.gov/2026-11314.pdf",
                },
            ],
        },
        faqs: [
            {
                id: "usa-total-cost",
                question: "What will I pay for a sourcing order from India to the USA?",
                answer: `You pay the product cost, the Ganges sourcing fee (${FIRST}% of the product cost on your first order, ${REPEAT}% from your second), international shipping, and US duty. Quotes are free and show the product cost, our fee and estimated shipping separately, so you can decide before you pay.`,
                link: SOURCING,
            },
            {
                id: "usa-small-business",
                question: "Can a small US business order a small quantity from India?",
                answer: "Yes. Ganges has no minimum order for most categories, so you can start with a small run. For custom or private-label products the maker may set a minimum, and we tell you the number in the quote before you commit.",
            },
            {
                id: "usa-delivery-time",
                question: "How long does delivery from India to the USA take?",
                answer: `Delivery takes ${DELIVERY_TIME} after we dispatch your shipment. Making a custom product, waiting for parcels from several stores and customs checks all add time before or after that, so tell us your date when you ask for a quote.`,
            },
            {
                id: "usa-jewellery",
                question: "Can Ganges ship gold or silver jewelry to the USA?",
                answer: "No. Ganges does not ship gold, silver, or gold- and silver-plated products to any country. Send us a photo or link before you buy any other jewelry, and we will tell you whether we can ship it.",
                link: PROHIBITED,
            },
        ],
    },
    uk: {
        title: "Ship from India to the UK: Sourcing & Shopping | Ganges",
        description: `A sourcing agent in India for UK shops, brands and families. Clear ${FIRST}% fee on your first order, goods checked before dispatch, delivery to your door.`,
        lead: "We are your buying team in India for the UK: we find the maker, agree the price, check the goods and send them to you. Prefer to choose yourself? Shop Indian stores with a free Indian address.",
        offersTitle: "How we help UK shops, brands and families",
        offers: [
            {
                title: "Boutiques and online shops",
                desc: "Block-print cotton, scarves, cushions and gifts from Indian makers, in small runs or in bulk, with your own label if you want one.",
            },
            {
                title: "Interiors and one-off pieces",
                desc: "Send a sketch, a size and a finish. We look for a workshop that can make it, and send you photos before it leaves India.",
            },
            {
                title: "Family shopping, one parcel",
                desc: `Buy sarees, kurtas, books or children's clothes from different Indian stores. We hold them free for ${FREE_STORAGE_DAYS} days, then post them together.`,
            },
        ],
        customs: {
            checked: "2026-12-28",
            points: [
                {
                    title: "£135 or less: no customs duty",
                    desc: "VAT still applies. Above £135 you pay VAT and customs duty, and the duty rate depends on the type of goods and where they were made.",
                },
                {
                    title: "0% duty with proof of origin",
                    desc: "Since July 2026, many goods made in India can enter at 0% duty. You need proof of origin, so ask us about it before the goods leave India.",
                },
                {
                    title: "Gifts of £39 or less: no VAT",
                    desc: "This is for real gifts between people. An order you placed for yourself does not count as a gift.",
                },
            ],
            sources: [
                { label: "GOV.UK: tax and duty on goods sent from abroad", url: "https://www.gov.uk/goods-sent-from-abroad/tax-and-duty" },
                { label: "GOV.UK: UK trade agreements in effect", url: "https://www.gov.uk/guidance/uk-trade-agreements-in-effect" },
                { label: "GOV.UK: proof of origin", url: "https://www.gov.uk/guidance/import-and-export-goods-using-preference-agreements" },
            ],
        },
        faqs: [
            {
                id: "uk-sourcing-agent",
                question: "Can Ganges be the sourcing agent for my UK shop?",
                answer: `Yes. Tell us the product, quantity and budget, and we find makers in India, negotiate, check the goods and ship them to the UK. The fee is ${FIRST}% of the product cost on your first order and ${REPEAT}% from your second. Quotes are free.`,
                link: SOURCING,
            },
            {
                id: "uk-food",
                question: "Can you send ghee, sweets or coffee from India to the UK?",
                answer: "No. Ganges does not ship ghee, foods made with milk, coffee, rice or lentils. The UK also restricts meat, dairy and other foods from abroad. Ask us on WhatsApp before you buy any packaged food, because each product is different.",
                link: PROHIBITED,
            },
            {
                id: "uk-split-order",
                question: "Should I split my UK order to stay under £135?",
                answer: "No, do not split one order only to avoid duty. The value on each parcel must be true and complete. It is better to ask for the full cost first: product, our fee and shipping are in your quote, and the UK rules for VAT and duty are in our guide.",
                link: guide("uk", "Read the UK customs guide"),
            },
            {
                id: "uk-delivery",
                question: "How quickly can my order reach the UK?",
                answer: `Once your shipment leaves us, delivery takes ${DELIVERY_TIME}. Custom work needs production time first, and customs can hold a parcel for checks. If you have a fixed date, such as a wedding or a shop opening, tell us at the start.`,
            },
        ],
    },
    uae: {
        title: "Ship from India to the UAE: Sourcing & Shopping | Ganges",
        description: `Source products from India for your UAE business or home. We find suppliers, check the goods and ship to the UAE. ${FIRST}% fee on your first order.`,
        lead: "Need goods from India for a shop, a hotel, an event or your home in the UAE? We find the supplier, check the order and ship it. You can also shop Indian stores with a free Indian address.",
        offersTitle: "Sourcing and shopping for the UAE",
        offers: [
            {
                title: "Retail and corporate gifts",
                desc: "Handicrafts, textiles and branded gift items, bought from several Indian suppliers and sent to you as one consignment.",
            },
            {
                title: "Hotels, restaurants and offices",
                desc: "Uniforms, table linen, cushions and decor made to your size, color and logo. We check the goods before dispatch.",
            },
            {
                title: "Festival and family shopping",
                desc: `Shop Diwali, Eid and wedding clothes from Indian stores. Parcels wait free for up to ${FREE_STORAGE_DAYS} days, then travel together.`,
            },
        ],
        customs: {
            checked: "2026-12-28",
            points: [
                {
                    title: "Up to AED 1,000 in Dubai",
                    desc: "Dubai Customs is reported to exempt personal shipments worth AED 1,000 or less from customs duty since 3 August 2026. Tobacco, e-cigarettes and alcohol are not included.",
                },
                {
                    title: "Other emirates may differ",
                    desc: "The notice comes from Dubai Customs. If your parcel enters through another emirate, ask the carrier which limit applies.",
                },
                {
                    title: "Ask about VAT",
                    desc: "The duty exemption is not a VAT exemption. Sources disagree on VAT for small parcels, so confirm it with the carrier.",
                },
            ],
            sources: [
                {
                    label: "News report on Dubai Customs Notice 16 of 2026 (WORLDEF, 5 August 2026)",
                    url: "https://worldef.com/2026/08/05/dubai-customs-aed-1000-duty-exemption/",
                },
            ],
        },
        faqs: [
            {
                id: "uae-bulk",
                question: "Can you source bulk orders from India for a UAE business?",
                answer: `Yes. Ganges handles bulk and private-label orders as well as single pieces. We contact suppliers, negotiate, check the goods and arrange shipping to the UAE. The fee is ${FIRST}% of the product cost on your first order and ${REPEAT}% from your second.`,
                link: SOURCING,
            },
            {
                id: "uae-several-suppliers",
                question: "Can you combine goods from several Indian suppliers for the UAE?",
                answer: "Yes. Each supplier sends the goods to us in India. We check them, combine them and send one shipment with one set of paperwork, so you deal with one company instead of many suppliers and couriers.",
            },
            {
                id: "uae-gold-perfume",
                question: "Can I send gold, perfume or incense from India to the UAE?",
                answer: "No. Ganges does not ship gold, silver, plated jewelry, perfume, incense or medicines in liquid form. Check our prohibited items list before you buy, or send us the product link on WhatsApp and we will check it for you.",
                link: PROHIBITED,
            },
            {
                id: "uae-delivery",
                question: "How long does shipping from India to the UAE take?",
                answer: `After dispatch, delivery takes ${DELIVERY_TIME}. Before that we need to receive or make your goods and check them. Order early for Eid, Diwali and wedding dates, when shops and makers in India are busy.`,
            },
        ],
    },
    canada: {
        title: "Ship from India to Canada: Sourcing & Shopping | Ganges",
        description: `Buy from India and ship to Canada in one combined parcel. Sourcing agent for shops, events and custom orders: ${FIRST}% fee on your first order, free quotes.`,
        lead: "From one wedding outfit to stock for your store, we buy in India for people and businesses in Canada. We check everything, combine it and ship it to your door.",
        offersTitle: "Buying from India for Canada, made simpler",
        offers: [
            {
                title: "Fewer parcels, fewer fees",
                desc: "Couriers often charge a handling fee on each parcel they clear. Combining several purchases into one shipment means one clearance.",
            },
            {
                title: "Group and community orders",
                desc: "Dance costumes, festival decor or matching outfits in many sizes. Send us the list and we manage the makers in India.",
            },
            {
                title: "Products for Canadian stores",
                desc: "Rugs, bedding, brassware and clothing, sourced to your budget. We send photos of the goods before they leave.",
            },
        ],
        customs: {
            checked: "2026-12-28",
            points: [
                {
                    title: "Only very small orders are tax-free",
                    desc: "By mail, goods worth CAN$20 or less are free of GST. Above that, expect GST or HST, plus duty on some products.",
                },
                {
                    title: "Gifts of CAN$60 or less",
                    desc: "Gifts mailed by family or friends abroad are also free of GST up to this value. Your own purchases are not gifts.",
                },
                {
                    title: "Tax depends on your province",
                    desc: "Some provinces collect HST instead of GST, and others add provincial sales tax. The carrier normally collects it on delivery.",
                },
            ],
            sources: [
                {
                    label: "Canada Border Services Agency: paying duty and taxes on goods by mail",
                    url: "https://www.cbsa-asfc.gc.ca/import/postal-postale/dtytx-drttx-eng.html",
                },
            ],
        },
        faqs: [
            {
                id: "canada-combine",
                question: "Why should I combine my Indian orders before shipping to Canada?",
                answer: `Nearly every parcel worth more than CAN$20 can be taxed, and couriers may add a fee each time. One combined shipment is cleared once. Ganges stores your parcels free for ${FREE_STORAGE_DAYS} days, so you have time to buy from several stores first.`,
                link: guide("canada", "Read the Canada customs guide"),
            },
            {
                id: "canada-custom",
                question: "Can you get custom clothing or decor made in India for Canada?",
                answer: `Yes. Send a photo, measurements, quantity and your date. We find a maker, share a free quote, follow the work and check the pieces before shipping. The sourcing fee is ${FIRST}% of the product cost on your first order and ${REPEAT}% after that.`,
                link: SOURCING,
            },
            {
                id: "canada-henna",
                question: "Can you ship henna, kumkum or diyas with candles to Canada?",
                answer: "No. Henna powder, kumkum, candles, incense and camphor are on the Ganges prohibited list. Clothes and most fabric decor are easier to send. Share your festival or wedding list on WhatsApp and we will mark what can go.",
                link: PROHIBITED,
            },
            {
                id: "canada-delivery",
                question: "When will my shipment from India arrive in Canada?",
                answer: `Delivery takes ${DELIVERY_TIME} from dispatch. The date also depends on when all your items reach us, how long custom work takes and whether customs opens the parcel. Tell us your date at the start and we will say if it is realistic.`,
            },
        ],
    },
    australia: {
        title: "Ship from India to Australia: Sourcing & Shopping | Ganges",
        description: `Source or shop from India and ship to Australia. We check materials and goods before dispatch. Sourcing fee ${FIRST}% on your first order, quotes are free.`,
        lead: "We source, check and ship products from India to homes and businesses in Australia. Ask us about materials first, because Australia inspects goods made from plants and animals.",
        offersTitle: "For Australian homes, labels and stores",
        offers: [
            {
                title: "Fashion and textile labels",
                desc: "Block-print fabric, garments and accessories made to your pattern. Start with a small run where the maker allows it.",
            },
            {
                title: "Homewares with the right materials",
                desc: "Wood, cane and other natural materials can need inspection. Tell us what you want and we ask the maker what it is made of.",
            },
            {
                title: "Indian stores, one shipment",
                desc: `Shop online in India as if you lived there. We receive your orders, store them free for ${FREE_STORAGE_DAYS} days and send them together.`,
            },
        ],
        customs: {
            checked: "2026-12-28",
            points: [
                {
                    title: "A$1,000 or less",
                    desc: "There is generally no duty or tax to pay at the border, except on tobacco and alcohol. The seller may charge GST when you buy.",
                },
                {
                    title: "More than A$1,000",
                    desc: "You need an import declaration, and you pay a processing charge plus the duty and taxes that apply.",
                },
                {
                    title: "Biosecurity checks",
                    desc: "Goods can be screened and inspected before delivery. Choose clean, finished products and avoid raw plant or animal material.",
                },
            ],
            sources: [
                { label: "Australian Border Force: buying online", url: "https://www.abf.gov.au/buying-online/buying-online" },
                {
                    label: "Australian Border Force: GST on low value goods",
                    url: "https://www.abf.gov.au/importing-exporting-and-manufacturing/importing/cost-of-importing-goods/gst-and-other-taxes/gst-on-low-value-goods",
                },
            ],
        },
        faqs: [
            {
                id: "australia-wood",
                question: "Can you ship wooden handicrafts from India to Australia?",
                answer: "Often yes, but ask before you order. Australia can inspect wooden and other plant-based goods, and may treat or refuse them. Send us a photo and the material, and check the import conditions first. We do not ship bulk furniture, plants, seeds or sandalwood.",
                link: guide("australia", "Read the Australia biosecurity guide"),
            },
            {
                id: "australia-label",
                question: "Can Ganges find a clothing manufacturer in India for my Australian label?",
                answer: `Yes. Share your design, fabric, sizes and quantity. We look for a suitable maker, send a free quote and check the goods before they leave. Our fee is ${FIRST}% of the product cost for the first order, then ${REPEAT}% from the second.`,
                link: SOURCING,
            },
            {
                id: "australia-food",
                question: "Can I send honey, rice or spices from India to Australia?",
                answer: "Ganges does not ship honey, rice, seeds, chilli powder or pepper. Australia also has strict rules on food and plant products. If you want another packaged food, send us the exact product link before you buy it.",
                link: PROHIBITED,
            },
            {
                id: "australia-delivery",
                question: "How many days does shipping from India to Australia take?",
                answer: `Allow ${DELIVERY_TIME} for delivery after dispatch. A border inspection can add days that we do not control. For custom orders, add the maker's production time, which we give you in the quote.`,
            },
        ],
    },
};

/** Priority pages with their own content, or undefined for the shared template. */
export const countryContent = (slug: string): CountryContent | undefined => COUNTRY_CONTENT[slug];
