/**
 * Prohibited and restricted items, plus country restrictions.
 * Single source for /prohibited-items, the FAQ and /llms-full.txt.
 */
export interface ProhibitedCategory {
    title: string;
    items: string[];
}

export const PROHIBITED_CATEGORIES: ProhibitedCategory[] = [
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

/** Destinations where a customs broker is required for clearance. */
export const BROKER_REQUIRED_COUNTRIES = ["China", "Bangladesh", "South Africa", "Mexico", "Brazil", "Japan", "Taiwan", "African countries"];

/** Destinations Ganges does not ship to. */
export const NO_SHIPPING_COUNTRIES = ["Afghanistan", "Pakistan", "Belarus", "Cuba", "Iran", "Iraq", "Libya", "North Korea", "Syria", "Myanmar (formerly Burma)", "Haiti", "Liberia", "Rwanda", "Somalia", "St. Helena", "Sudan", "Democratic Republic of the Congo", "Comoros", "Falkland Islands", "Johnston Island", "Kiribati", "Mayotte Island", "Nauru", "Niue", "St. Pierre and Miquelon", "Solomon Islands", "Tajikistan", "Tokelau Islands", "Tuvalu", "Wake Islands", "Equatorial Guinea", "Guinea-Bissau", "Sierra Leone", "Yemen Arab Republic", "Russia", "Lebanon", "Ukraine", "Palestine"];
