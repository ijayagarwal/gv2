/**
 * Indian online stores shown on the site (logo files live in
 * public/images/marketplaces). Used by the logo marquee, FAQ and llms.txt.
 */
export interface Marketplace {
    file: string;
    name: string;
}

export const MARKETPLACES: Marketplace[] = [
    { file: "01_blinkit_logo.png", name: "Blinkit" },
    { file: "02_zepto_logo.jpeg", name: "Zepto" },
    { file: "03_purplle_logo.jpeg", name: "Purplle" },
    { file: "04_zivame_logo.jpeg", name: "Zivame" },
    { file: "05_Ajio_logo.jpg", name: "AJIO" },
    { file: "06_amazon_logo.png", name: "Amazon India" },
    { file: "07_flipkart_logo.jpeg", name: "Flipkart" },
    { file: "08_firstcry_logo.png", name: "FirstCry" },
    { file: "09_indiamart_logo.jpeg", name: "IndiaMART" },
    { file: "10_jiomart_logo.png", name: "JioMart" },
    { file: "11_meesho_logo.png", name: "Meesho" },
    { file: "12_myntra_logo.jpeg", name: "Myntra" },
    { file: "13_nykaa_logo.jpeg", name: "Nykaa" },
    { file: "14_pepperfry_logo.png", name: "Pepperfry" },
    { file: "15_shopclues_logo.jpeg", name: "ShopClues" },
    { file: "16_snapdeal_logo.png", name: "Snapdeal" },
];
