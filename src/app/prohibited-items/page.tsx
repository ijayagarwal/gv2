import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { BROKER_REQUIRED_COUNTRIES, NO_SHIPPING_COUNTRIES, PROHIBITED_CATEGORIES } from "@/content/prohibited-items";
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
                        {BROKER_REQUIRED_COUNTRIES.map((c) => (
                            <li key={c}>{c}</li>
                        ))}
                    </ul>

                    <h3 className="text-lg font-bold text-navy mt-8 mb-4">Countries we DO NOT ship to:</h3>
                    <p className="text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-xl border border-gray-100">
                        Afghanistan, Pakistan, Belarus, Cuba, Iran, Iraq, Libya, North Korea, Syria, My<p className="text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-xl border border-gray-100">
                        {NO_SHIPPING_COUNTRIES.join(", ")}.
                    </p>order because some sellers/e-commerce platforms do not accept the return of the products.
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
