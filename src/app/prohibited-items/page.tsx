import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { XCircle, Mail } from "lucide-react";
import { SUPPORT_EMAIL, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";

const PAGE_TITLE = "Prohibited Items: What You Can't Ship from India | Ganges";
const PAGE_DESCRIPTION = "The items Ganges cannot ship from India, including controlled goods, certain foods, medicines, chemicals, jewellery and precious metals. Check before you shop.";

export const metadata = buildMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/prohibited-items",
    ogEyebrow: "Ganges policies",
    ogHeadline: "Prohibited Items",
});

const pageSchema = [
    webPageSchema({ name: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/prohibited-items" }),
    breadcrumbSchema([{ name: "Prohibited Items", path: "/prohibited-items" }]),
];

const PROHIBITED_CATEGORIES = [
    {
        title: "Items Under Export/Import Control",
        items: [
            "Goods that are subject to export restrictions imposed by Indian authorities.",
            "Items that face import restrictions in transit or destination countries."
        ]
    },
    {
        title: "Adult Material",
        items: [
            "Pornography",
            "Sexual Wellness products (condom, lube, spray etc)",
            "Sex Toys",
            "Any Sexual wellness medicines/supplements"
        ]
    },
    {
        title: "Agriculture Products",
        items: [
            "Agriculture products (e.g., fertilizers, Ginger, garlic paste or whole)",
            "Plants & any Seeds",
            "Soil Samples",
            "Plant Samples - Leaves, seeds, fruits"
        ]
    },
    {
        title: "Alcohol, Tobacco, and Related Items",
        items: [
            "Alcoholic beverages",
            "Cigarettes / E-cigarettes / Vape",
            "Hookah flavors/vape liquids",
            "Nicotine and substance",
            "Pan/Gutka/ Areca Nuts",
            "Any Tobacco related products",
            "Any drugs, affim and any other substance"
        ]
    },
    {
        title: "Animal Products and By-Products",
        items: [
            "Animal products, Animal supplements, and Animal Medical supplies.",
            "Animal Feed/Food",
            "Dairy, meat, fish, perishable, and animal-based food items.",
            "Human and animal remains, ashes",
            "Peacock feathers (any bird)",
            "Live organs or human remains",
            "Live or deceased animals, animal trophies, parts, or by-products (e.g., ivory, hides, shark fins).",
            "Any poultry/cattle supplies, food"
        ]
    },
    {
        title: "Antiques, Art, and Collectibles",
        items: [
            "Antiques",
            "Coins (silver/gold)",
            "Collectible cash, fake/dummy money, payment cards. Fake gold/silver coins/bars"
        ]
    },
    {
        title: "Beverages and Food Items",
        items: [
            "Alcoholic beverages",
            "Beverages requiring refrigeration or environmental control",
            "Meltable chocolates",
            "Coffee, Dal (lentil)",
            "Rice , Black Rice any Rice",
            "Ghee, Honey, Non-veg Pickle",
            "Perishable foods",
            "Pepper & Salt , Any salt",
            "Any Sugar",
            "Herbs, Millets, Mustard",
            "Any Liquid Beverages or food items",
            "Cooking oils",
            "Any non-veg items",
            "Chilly Powder/Flake",
            "Any soft Drinks / Energy drinks",
            "Milk Made Food Items & Milk Powder"
        ]
    },
    {
        title: "Chemical, Hazardous, and Controlled Substances",
        items: [
            "Charcoal (powder, cream, etc.)",
            "Dyes (hair, textile, etc.)",
            "Dry Ice",
            "Glue / SuperGlue / Fabric Glue",
            "Magnetized materials.",
            "Paints, Sealants, silicon",
            "Hand sanitizers, Mosquito repellent",
            "Toxic or infectious substances, Rat poison and any other poison substance"
        ]
    },
    {
        title: "Documents, Currency, and Cards",
        items: [
            "Currency notes, any Currency coins, Coins (silver/gold)",
            "Government-issued documents (passports, IDs, driving licenses)",
            "Debit/credit cards, Traveler's cheques, Gift cards/Money Coupons, Lottery tickets",
            "High-value gadgets containing data (hard disks, Memory card, Pendrive etc.)"
        ]
    },
    {
        title: "Electronics and Gadgets",
        items: [
            "Drone cameras, Hoverboards",
            "DSLR cameras (can ship without lenses)",
            "Laptop/desktops/monitors",
            "Speakers, Television",
            "High-value gadgets, Radar detectors, Lasers",
            "Walkie talkies",
            "Printers / Printers INK, cartridges",
            "Power Bank"
        ]
    },
    {
        title: "Explosives, Flammable, and Dangerous Goods",
        items: [
            "Batteries (Propane, Butane, Hydrogen, Helium)",
            "Charcoal, Matches, Lighters",
            "Crackers, Candles, Birthday poppers",
            "Lithium batteries, Power banks",
            "Toy weapons, paintball guns, any Toy guns, Antique weapons",
            "Fake grenades, items that could be used as weapons",
            "Flammable or combustible materials, including liquids/solids and oxidizers.",
            "Radioactive materials.",
            "Items containing magnets, or other regulated components"
        ]
    },
    {
        title: "Healthcare and Medical Supplies",
        items: [
            "Insulin, Medical samples , syringe",
            "Dental Samples",
            "N95 & other face masks (4 ply, 8 ply)",
            "Powder format supplements",
            "Any liquid medicines",
            "Any unbranded medicines / Herbs / Powders/creams",
            "Contact Lense , Power Eye Glases"
        ]
    },
    {
        title: "Household Items",
        items: [
            "Bulbs",
            "Candles, Birthday poppers",
            "Knives, Blade, Scissors, swords, Any sharp items more than 5 inch",
            "Glue,Fevikwik,Gums",
            "Mattress, coir",
            "Air conditioners, Air purifiers, Refrigerator any bulk appliances",
            "Bulk Furniture"
        ]
    },
    {
        title: "Jewelry and Precious Metals",
        items: [
            "Gold, silver, and gold/silver-plated products",
            "High-value gadgets containing precious metals/Stones."
        ]
    },
    {
        title: "Beauty and Cosmetics",
        items: [
            "Nail polish, Nail polish Remover, any petroleum-based cosmetics",
            "Perfumes, Deodorants, Solid fragrances, or any fragrance",
            "Kajal",
            "Sandalwood-based powder, Multani Mitti powder",
            "Hair Extensions",
            "Hair color , Mehandi/Henna Powder, shikakai",
            "Hair Spray / Body Spray",
            "WAX hot/cold"
        ]
    },
    {
        title: "Religious and Cultural Items",
        items: [
            "Incense sticks, Agabatti, Incense cones, Dhoop, Sambrani, Resins, Camphor any flammable items",
            "Vibhuti, Kumkum, Turmeric, Pooja Oil",
            "Ganga Jal, Gomutra, and Any liquids",
            "Cow dung, Homa/Havan Flammable items"
        ]
    },
    {
        title: "Car/Bike Accessories",
        items: [
            "Engine Oil, Coolant any oils / Lubricants",
            "Bulk parts",
            "Spray paints",
            "Bike Battery",
            "Tyres and tubes",
            "Petrol/Deisel"
        ]
    },
    {
        title: "Miscellaneous Restricted Items",
        items: [
            "Battery shells",
            "Peacock feathers or any other feathers",
            "Sandalwood & red sandals",
            "Fake currency, fake gold/silver coins/bars",
            "Detergent Powder/Soap , Bleach Powder , Sanitary Liquid/Acid",
            "WAX"
        ]
    }
];

export default function ProhibitedItemsPage() {
    return (
        <div className="min-h-screen bg-gray-50 pt-32 pb-24">
            <JsonLd data={pageSchema} />
            <div className="max-w-5xl mx-auto px-6 lg:px-12">

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">What We Cannot Send</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        For safety, legal, and compliance reasons, the following items are strictly prohibited from being shipped internationally via Ganges.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {PROHIBITED_CATEGORIES.map((category, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h3 className="text-xl font-serif font-bold text-navy mb-4 border-b border-gray-50 pb-3">{category.title}</h3>
                            <ul className="space-y-3">
                                {category.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-gray-600">
                                        <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Country Restrictions */}
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 mb-16">
                    <h2 className="text-2xl font-serif font-bold text-navy mb-6">International Shipping Restrictions</h2>

                    <p className="text-gray-700 mb-6 font-medium">
                        NOTE: In addition to our listed prohibited items, certain goods may be restricted or prohibited by carriers or customs authorities due to international shipping regulations of the destination countries. For further clarification and to ensure compliance, kindly contact our support team.
                    </p>

                    <h3 className="text-lg font-bold text-navy mt-8 mb-4">Countries requiring a broker for customs clearance:</h3>
                    <ul className="list-disc pl-6 text-gray-600 grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
                        <li>China</li>
                        <li>Bangladesh</li>
                        <li>South Africa</li>
                        <li>Mexico</li>
                        <li>Brazil</li>
                        <li>Japan</li>
                        <li>Taiwan</li>
                        <li>African countries</li>
                    </ul>

                    <h3 className="text-lg font-bold text-navy mt-8 mb-4">Countries we DO NOT ship to:</h3>
                    <p className="text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-xl border border-gray-100">
                        Afghanistan, Pakistan, Belarus, Cuba, Iran, Iraq, Libya, North Korea, Syria, Myanmar (formerly Burma), Haiti, Liberia, Rwanda, Somalia, St. Helena, Sudan, Democratic Republic of the Congo, Comoros, Falkland Islands, Johnston Island, Kiribati, Mayotte Island, Nauru, Niue, St. Pierre and Miquelon, Solomon Islands, Tajikistan, Tokelu Islands, Tuvalu, Wake Islands, Equatorial Guinea, Guinea-Bissau, Sierra Leone, Yemen Arab Republic, Russia, Lebanon, Ukraine, Palestine.
                    </p>

                    <p className="text-gray-700 mt-6 font-medium italic">
                        If you still have any doubts, please get in touch with our customer support team before making an order because some sellers/e-commerce platforms do not accept the return of the products.
                    </p>
                </div>

                {/* Contact Section */}
                <div className="bg-navy p-10 rounded-2xl text-center text-white">
                    <h2 className="text-3xl font-serif font-bold mb-4">Need Help or Clarification?</h2>
                    <p className="text-white/80 mb-8 max-w-lg mx-auto">
                        If you are unsure whether your item is prohibited or restricted, our support team is available 24/7 to assist you.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <WhatsAppButton message={WHATSAPP_MESSAGES.support} size="lg">
                            WhatsApp Us
                        </WhatsAppButton>
                        <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:-translate-y-1">
                            <Mail className="w-5 h-5" /> Email Support
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
}
