/** Sourcing enquiry form: fields, limits and checks shared by the form and the API route. */

export const ENQUIRY_FIELDS = {
    name: { max: 100, required: "Please enter your name." },
    email: { max: 254, required: "Please enter your email address." },
    country: { max: 60, required: "Please enter your country." },
    product: { max: 2000, required: "Please tell us what you need." },
    quantity: { max: 100, required: "Please enter a quantity. A rough number is fine." },
    budget: { max: 100, required: null },
    link: { max: 500, required: null },
} as const;

export type EnquiryField = keyof typeof ENQUIRY_FIELDS;
export type Enquiry = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/** Hidden field that people never see. Anything in it means a bot filled the form. */
export const HONEYPOT_FIELD = "contact_reason_2";
/** A person needs longer than this to fill in five fields. */
export const MIN_FILL_MS = 3000;

const EMAIL = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]{2,}$/;

/** Accepts "example.com/item" as well as a full address. Null when it is not a web link. */
function webLink(value: string): string | null {
    try {
        const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
        return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.toString() : null;
    } catch {
        return null;
    }
}

export function validateEnquiry(input: Record<string, unknown>): { data: Enquiry; errors: EnquiryErrors } {
    const data = {} as Enquiry;
    const errors: EnquiryErrors = {};

    for (const key of Object.keys(ENQUIRY_FIELDS) as EnquiryField[]) {
        const raw = typeof input[key] === "string" ? (input[key] as string) : "";
        // Only the product description may have line breaks; elsewhere they could forge email headers.
        const value =
            key === "product"
                ? raw.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, " ").trim()
                : raw.replace(/[\s\u0000-\u001f\u007f]+/g, " ").trim();
        const { max, required } = ENQUIRY_FIELDS[key];
        data[key] = value;
        if (!value && required) errors[key] = required;
        else if (value.length > max) errors[key] = `Please keep this under ${max} characters.`;
    }

    if (data.email && !errors.email && !EMAIL.test(data.email)) {
        errors.email = "Please check your email address. It should look like name@example.com.";
    }
    if (data.link && !errors.link) {
        const link = webLink(data.link);
        if (link) data.link = link;
        else errors.link = "Please check the link, or leave it empty.";
    }
    return { data, errors };
}

/** Plain-text summary, used for the email and for the WhatsApp fallback. */
export function enquiryText(e: Enquiry): string {
    return [
        `Name: ${e.name}`,
        `Email: ${e.email}`,
        `Country: ${e.country}`,
        `Quantity: ${e.quantity}`,
        `Target budget: ${e.budget || "Not given"}`,
        `Reference link: ${e.link || "Not given"}`,
        "",
        "Product needed:",
        e.product,
    ].join("\n");
}
