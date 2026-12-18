import {
    BRAND_DESCRIPTION,
    FOUNDED_DISPLAY,
    FREE_STORAGE_DAYS,
    HAAT_URL,
    LEGAL_FORM,
    LEGAL_NAME,
    LOCATION,
    OFFICES_DISPLAY,
    SOCIAL_PROFILES,
    SUPPORT_EMAIL,
    WHATSAPP_DISPLAY,
} from "@/lib/site-config";

/**
 * "Ganges at a glance": verifiable company facts in one place. These match
 * the Organization schema and llms.txt exactly.
 * TODO(owner): add founder name(s) and role(s) once you want them public.
 */
export function CompanyFacts() {
    const facts: { label: string; value: React.ReactNode }[] = [
        { label: "Brand", value: "Ganges" },
        { label: "Operated by", value: `${LEGAL_NAME} (${LEGAL_FORM})` },
        { label: "Offices", value: `${OFFICES_DISPLAY}, India` },
        { label: "Registered office", value: `${LOCATION.street}, ${LOCATION.city}, ${LOCATION.region}, ${LOCATION.country}` },
        { label: "Operating since", value: FOUNDED_DISPLAY },
        { label: "Services", value: "Virtual Indian address, package forwarding, parcel consolidation, personal shopper, sourcing agent, bulk/B2B sourcing" },
        { label: "Free storage", value: `${FREE_STORAGE_DAYS} days in the India warehouse` },
        {
            label: "Marketplace",
            value: (
                <a href={HAAT_URL} className="text-saffron hover:text-navy font-semibold">
                    Ganges Haat (haatglobal.com)
                </a>
            ),
        },
        { label: "WhatsApp & phone", value: WHATSAPP_DISPLAY },
        { label: "Email", value: SUPPORT_EMAIL },
        {
            label: "Profiles",
            value: (
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                    <a href={SOCIAL_PROFILES.linkedin} className="text-saffron hover:text-navy font-semibold" rel="me">LinkedIn</a>
                    <a href={SOCIAL_PROFILES.instagram} className="text-saffron hover:text-navy font-semibold" rel="me">Instagram</a>
                    <a href={SOCIAL_PROFILES.x} className="text-saffron hover:text-navy font-semibold" rel="me">X</a>
                    <a href={SOCIAL_PROFILES.facebook} className="text-saffron hover:text-navy font-semibold" rel="me">Facebook</a>
                </span>
            ),
        },
    ];

    return (
        <section id="company-facts" className="py-20 px-6 md:px-12 bg-cream scroll-mt-32" aria-labelledby="company-facts-title">
            <div className="max-w-5xl mx-auto">
                <span className="text-saffron font-bold tracking-widest uppercase text-sm">Company facts</span>
                <h2 id="company-facts-title" className="mt-3 text-3xl md:text-4xl font-serif font-bold text-navy">
                    Ganges at a glance
                </h2>
                <p className="mt-4 text-lg text-navy/80 leading-relaxed max-w-3xl">{BRAND_DESCRIPTION}</p>

                <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 border-t border-navy/10">
                    {facts.map((f) => (
                        <div key={f.label} className="py-4 border-b border-navy/10">
                            <dt className="text-sm font-semibold uppercase tracking-wide text-navy/50">{f.label}</dt>
                            <dd className="mt-1 text-navy">{f.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
