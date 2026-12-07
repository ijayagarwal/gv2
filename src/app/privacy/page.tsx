import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppHelpCard } from "@/components/whatsapp-help-card";

const PAGE_TITLE = "Privacy Policy: How Ganges Handles Your Personal Data";
const PAGE_DESCRIPTION = "How Ganges collects, stores, uses and shares your personal information when you use our India shopping, shipping and sourcing services, and the choices you have.";

export const metadata = buildMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    path: "/privacy",
    ogEyebrow: "Ganges policies",
    ogHeadline: "Privacy Policy",
});

const pageSchema = [
    webPageSchema({ name: PAGE_TITLE, description: PAGE_DESCRIPTION, path: "/privacy" }),
    breadcrumbSchema([{ name: "Privacy Policy", path: "/privacy" }]),
];

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-gray-50 pt-32 pb-24">
            <JsonLd data={pageSchema} />
            <div className="max-w-4xl mx-auto px-6 lg:px-12 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">
                <h1 className="text-4xl font-serif font-bold text-navy mb-8 border-b border-gray-100 pb-6">Privacy Policy</h1>

                <div className="space-y-6 text-gray-700 leading-relaxed font-sans">
                    <p>
                        This privacy policy (“Privacy Policy”) is designed to help you, the user (“User”) understand how we collect, store, and use your personal and non-Personal Information, classified as mandatory or voluntary, which you decide to share with us when you access Ganges Website and the associated networks, to help you make effective and informed decisions, and the choices you have regarding sharing of such information with us. Personal information includes information that alone or when in combination with other information may be used to readily identify, contact, or locate you (“Personal Information”).
                    </p>

                    <p>
                        You fully agree to use the Platform, or third-party Platforms that link to the Platform and any associated Platform(s), in the manner in which it is intended for use. If you do not agree to this Policy, we advise you to stop using our services.
                    </p>

                    <p>
                        Accessing, transacting, or otherwise using the Platform indicates your agreement to all terms of use and subscriptions of the Platform. If you have any questions regarding the usage of the Platform, please proceed to read this document.
                    </p>

                    <p>
                        We store, process, and collect your information where it is necessary and relevant to our dealings with you. The information that you share with us will be stored with us for as long as we are either required to by law or is relevant for the purpose for which it was collected. We will not share your information with any third party without your consent, unless we become legally compelled.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">1. Collection of Information</h2>
                    <p>
                        We, our officers, employees and agents (if appointed) are required to collect certain information (which may include sensitive personal information) from you to assist us in our relationship with you.
                        You understand that during the course of using the Platform you may be providing Ganges and its affiliates, agents, vendors or partners, such information about yourself that may constitute as “sensitive personal information” as defined by the Information Technology Act, 2000 and the Information Technology Act (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information), Rules, 2011, and you hereby provide your consent for use of such sensitive personal information in such manner as has been provided in this Privacy Policy.
                    </p>
                    <p><strong>User-Provided Information:</strong> You will provide us your Personal Information including first name, last name, email, phone number and any other information you provide, when you register for a User Account. If you correspond with us by email, we may retain the content of your email messages, your email address and our responses. We may also retain any messages you send through the Services. Ganges holds the Personal Information in its records relating to past, present and potential future Users. Ganges collects and maintains such data in order to meet its legitimate interests as Users, to comply with certain requirements as mandated by the law and fulfil any contractual obligations it may undertake.</p>
                    <p><strong>Information received from third parties:</strong> In addition to the information that you provide us directly, we may receive information about you from others (If you Sign up with your Google or Facebook account, Ganges will obtain information from these account). We may receive information about you from other Users as they use our Services, from social media when you login using your social media account, or from our partners who help us in promoting our business.</p>
                    <p><strong>Non-personal identification information:</strong> We may collect non-personal identification information about the Users whenever they interact with us. Non-personal information may include the browser name, the type of computer and technical information about the Users and means of connection.</p>
                    <p><strong>Log File Information:</strong> Log file information is automatically reported by your browser each time you access a web page. When you use the Platform, our servers automatically record certain log file information.</p>
                    <p><strong>Location Information:</strong> You may choose to publish your location in along with your Personal Information and update your address on the Platform. We may also use other data from your device to determine location.</p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">2. Use of collected information</h2>
                    <p>We use the Personal Information you submit to operate, maintain, and provide to you the features and functionality of the Platform. We may collect and use User’s Personal Information for the following purposes:</p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Improve customer service:</strong> Information you provide helps us respond to your customer service requests and support needs more efficiently.</li>
                        <li><strong>Personalize User experience:</strong> We may use information in the aggregate to understand how a User uses the Services and resources provided on the Platform.</li>
                        <li><strong>Manage User account:</strong> We use your information to manage your registration of Services.</li>
                        <li><strong>Communications:</strong> We may use the email address to respond to your inquiries, questions, and/or other requests. You will also receive emails that may include Ganges news, updates, related product or service information, etc.</li>
                        <li><strong>Audit:</strong> Following termination or deactivation of your account, we may retain profile information and user content for a reasonable time for backup, archival, or audit purposes.</li>
                        <li><strong>Other purposes:</strong> Including prevention, detection and fighting fraud, processing applications, meeting contractual obligations, and ensuring legal compliance.</li>
                    </ul>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">3. Sharing of collected information</h2>
                    <p>
                        We may use third party service providers to help us operate our business and the Platform or administer activities on our behalf. We may pass your Personal Information including your name and address on to a third party in order to deliver the services you have requested for.
                    </p>
                    <p>
                        Except as otherwise described in this Privacy Policy, We will not disclose Personal Information to any third party unless required to do so by law or with your prior permission.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">4. Browser usage and cookies</h2>
                    <p>
                        We may place ‘cookies’ on your personal computer/laptop regularly. The Platform uses cookies to keep track of your session, shopping cart, advertising, deliver content specific to your interests and to help you save your login information for easy access. You can accept or decline cookies.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">5. Third Parties</h2>
                    <p>
                        The Platform might display URL’s that direct you to other Platforms in good faith to collect/check your Personal Information. However, many Platforms that are not associated or authorised by Ganges may have weblinks leading to the Platform and any associated Platform(s). We encourage you to read the individual privacy policies of these sites.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">6. Security precautions</h2>
                    <p>
                        We safeguard your privacy using known security standards and procedures and comply with applicable data protection laws. We combine industry-approved physical, electronic, and procedural safeguards to ensure that your information is well protected. However, no method of transmission of information over the internet is 100% secure, therefore we do not guarantee the security of information you transmit to us via email.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">7. Opt-out</h2>
                    <p>
                        Users may opt-out of receiving communications from us on behalf of our partners. To opt-out of receiving any communications, please click on unsubscribe link in the news mail, or change notifications preferences in your User Account.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">8. Minors’ Information</h2>
                    <p>
                        Ganges is not marketed towards persons under the age of eighteen (18). If we discover that it has inadvertently collected Personal Information about individuals under the age eighteen (18), we will promptly delete such information.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">9. Changes in privacy statement</h2>
                    <p>
                        We reserve the right to update or modify this Privacy Policy at any time and provide the updates on pages we deem fit. Your continued usage of our Services, after changes in our Privacy Policy, confirms your acceptance of those changes.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">10. Consent</h2>
                    <p>
                        By submitting data to us or to our agent, you consent to our use of your data in the manner set out in this Privacy Policy and agree to have your personal data transferred and processed across national boundaries. If you have any queries regarding this Privacy Policy, please email us at support@ganges.world.
                    </p>

                    <h2 className="text-2xl font-serif font-semibold text-navy mt-10 mb-4">11. Queries and Grievance Officer</h2>
                    <div className="bg-gray-50 border border-gray-200 p-6 rounded-xl mt-4">
                        <p className="font-semibold text-navy mb-2">Ganges Grievance Team / JAY PARAS AGENCIES</p>
                        <p>Address: Agra road, Jaipur, Rajasthan, India</p>
                        <p>Email: <a href="mailto:support@ganges.world" className="text-saffron hover:underline">support@ganges.world</a></p>
                    </div>

                </div>

                <WhatsAppHelpCard />
            </div>
        </div>
    );
}
