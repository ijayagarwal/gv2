import { SUPPORT_EMAIL, SUPPORT_HOURS, WHATSAPP_DISPLAY, WHATSAPP_MESSAGES } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/whatsapp-button";

/**
 * Small "still have questions?" block dropped at the bottom of the policy and
 * long-form pages so WhatsApp is never more than one tap away.
 */
export function WhatsAppHelpCard({
    title = "Still have questions?",
    description = `Our team is on WhatsApp ${SUPPORT_HOURS}, for shipping, sourcing or anything else about buying from India.`,
    message = WHATSAPP_MESSAGES.support,
}: {
    title?: string;
    description?: string;
    message?: string;
}) {
    return (
        <div data-cta-location="help_card" className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
            <div>
                <h3 className="text-xl font-serif font-bold text-navy mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-xl">{description}</p>
                <p className="text-gray-500 text-xs mt-3">
                    WhatsApp {WHATSAPP_DISPLAY} · {SUPPORT_EMAIL}
                </p>
            </div>
            <WhatsAppButton message={message} size="md" className="shrink-0 w-full sm:w-auto">
                Chat on WhatsApp
            </WhatsAppButton>
        </div>
    );
}
