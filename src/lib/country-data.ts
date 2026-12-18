
export interface CountryData {
    slug: string;
    name: string;
    flagUrl: string;
    currency: string;
    shippingRate: string;
    /** Name as used mid-sentence, e.g. "the USA". Defaults to `name`. */
    nameInSentence?: string;
}

export const COUNTRIES: CountryData[] = [
    { slug: "usa", name: "USA", flagUrl: "https://flagcdn.com/w320/us.png", currency: "USD", shippingRate: "₹1400", nameInSentence: "the USA" },
    { slug: "uk", name: "UK", flagUrl: "https://flagcdn.com/w320/gb.png", currency: "GBP", shippingRate: "₹1400", nameInSentence: "the UK" },
    { slug: "australia", name: "Australia", flagUrl: "https://flagcdn.com/w320/au.png", currency: "AUD", shippingRate: "₹1400" },
    { slug: "canada", name: "Canada", flagUrl: "https://flagcdn.com/w320/ca.png", currency: "CAD", shippingRate: "₹1400" },
    { slug: "uae", name: "UAE", flagUrl: "https://flagcdn.com/w320/ae.png", currency: "AED", shippingRate: "₹1400", nameInSentence: "the UAE" },
    { slug: "singapore", name: "Singapore", flagUrl: "https://flagcdn.com/w320/sg.png", currency: "SGD", shippingRate: "₹1400" },
    { slug: "germany", name: "Germany", flagUrl: "https://flagcdn.com/w320/de.png", currency: "EUR", shippingRate: "₹1400" },
    { slug: "new-zealand", name: "New Zealand", flagUrl: "https://flagcdn.com/w320/nz.png", currency: "NZD", shippingRate: "₹1400" },
    { slug: "saudi-arabia", name: "Saudi Arabia", flagUrl: "https://flagcdn.com/w320/sa.png", currency: "SAR", shippingRate: "₹1400" },
    { slug: "kuwait", name: "Kuwait", flagUrl: "https://flagcdn.com/w320/kw.png", currency: "KWD", shippingRate: "₹1400" },
    { slug: "qatar", name: "Qatar", flagUrl: "https://flagcdn.com/w320/qa.png", currency: "QAR", shippingRate: "₹1400" },
    { slug: "oman", name: "Oman", flagUrl: "https://flagcdn.com/w320/om.png", currency: "OMR", shippingRate: "₹1400" },
    { slug: "bahrain", name: "Bahrain", flagUrl: "https://flagcdn.com/w320/bh.png", currency: "BHD", shippingRate: "₹1400" },
    { slug: "malaysia", name: "Malaysia", flagUrl: "https://flagcdn.com/w320/my.png", currency: "MYR", shippingRate: "₹1400" },
    { slug: "thailand", name: "Thailand", flagUrl: "https://flagcdn.com/w320/th.png", currency: "THB", shippingRate: "₹1400" },
    { slug: "japan", name: "Japan", flagUrl: "https://flagcdn.com/w320/jp.png", currency: "JPY", shippingRate: "₹1400" },
    { slug: "south-korea", name: "South Korea", flagUrl: "https://flagcdn.com/w320/kr.png", currency: "KRW", shippingRate: "₹1400" },
    { slug: "france", name: "France", flagUrl: "https://flagcdn.com/w320/fr.png", currency: "EUR", shippingRate: "₹1400" },
    { slug: "italy", name: "Italy", flagUrl: "https://flagcdn.com/w320/it.png", currency: "EUR", shippingRate: "₹1400" },
    { slug: "spain", name: "Spain", flagUrl: "https://flagcdn.com/w320/es.png", currency: "EUR", shippingRate: "₹1400" },
    { slug: "netherlands", name: "Netherlands", flagUrl: "https://flagcdn.com/w320/nl.png", currency: "EUR", shippingRate: "₹1400", nameInSentence: "the Netherlands" },
    { slug: "switzerland", name: "Switzerland", flagUrl: "https://flagcdn.com/w320/ch.png", currency: "CHF", shippingRate: "₹1400" },
    { slug: "sweden", name: "Sweden", flagUrl: "https://flagcdn.com/w320/se.png", currency: "SEK", shippingRate: "₹1400" },
    { slug: "denmark", name: "Denmark", flagUrl: "https://flagcdn.com/w320/dk.png", currency: "DKK", shippingRate: "₹1400" },
    { slug: "norway", name: "Norway", flagUrl: "https://flagcdn.com/w320/no.png", currency: "NOK", shippingRate: "₹1400" },
    { slug: "ireland", name: "Ireland", flagUrl: "https://flagcdn.com/w320/ie.png", currency: "EUR", shippingRate: "₹1400" },
    { slug: "sri-lanka", name: "Sri Lanka", flagUrl: "https://flagcdn.com/w320/lk.png", currency: "LKR", shippingRate: "₹1400" },
    { slug: "nigeria", name: "Nigeria", flagUrl: "https://flagcdn.com/w320/ng.png", currency: "NGN", shippingRate: "₹1400" },
    { slug: "south-africa", name: "South Africa", flagUrl: "https://flagcdn.com/w320/za.png", currency: "ZAR", shippingRate: "₹1400" },
    { slug: "brazil", name: "Brazil", flagUrl: "https://flagcdn.com/w320/br.png", currency: "BRL", shippingRate: "₹1400" },
    { slug: "hong-kong", name: "Hong Kong", flagUrl: "https://flagcdn.com/w320/hk.png", currency: "HKD", shippingRate: "₹1400" },
    { slug: "philippines", name: "Philippines", flagUrl: "https://flagcdn.com/w320/ph.png", currency: "PHP", shippingRate: "₹1400", nameInSentence: "the Philippines" },
    { slug: "maldives", name: "Maldives", flagUrl: "https://flagcdn.com/w320/mv.png", currency: "MVR", shippingRate: "₹1400", nameInSentence: "the Maldives" },
    { slug: "seychelles", name: "Seychelles", flagUrl: "https://flagcdn.com/w320/sc.png", currency: "SCR", shippingRate: "₹1400" },
    { slug: "mauritius", name: "Mauritius", flagUrl: "https://flagcdn.com/w320/mu.png", currency: "MUR", shippingRate: "₹1400" }
];

/** "the USA", "Germany", ... — for use inside sentences and titles. */
export function countryInSentence(country: CountryData) {
    return country.nameInSentence ?? country.name;
}

/**
 * flagcdn serves fixed widths (20, 40, 80, 160, 320, 640...). Request the
 * smallest one that covers the rendered size instead of the 320px default.
 */
export function flagAt(flagUrl: string, width: 20 | 40 | 80 | 160 | 320) {
    return flagUrl.replace(/\/w\d+\//, `/w${width}/`);
}

export const INDIA_FLAG_URL = "https://flagcdn.com/w320/in.png";
