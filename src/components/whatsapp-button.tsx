import { cn } from "@/lib/utils";
import { WHATSAPP_MESSAGES, whatsappLink } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

type Variant = "solid" | "outline" | "ghost" | "light";

const VARIANTS: Record<Variant, string> = {
    // Official WhatsApp green — used for the primary "talk to us" CTAs.
    solid: "bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-lg hover:shadow-xl",
    // For dark (navy) backgrounds.
    outline: "border border-[#25D366]/60 text-[#25D366] hover:bg-[#25D366] hover:text-white",
    // For light backgrounds where a filled green would fight the page.
    ghost: "text-[#128C7E] hover:text-[#25D366] hover:bg-[#25D366]/10",
    // White pill with green text, for use on top of saffron/photography.
    light: "bg-white text-[#128C7E] hover:bg-[#25D366] hover:text-white shadow-lg",
};

const SIZES = {
    sm: "text-xs py-2 px-4 gap-2",
    md: "text-sm sm:text-base py-3 px-6 gap-2.5",
    lg: "text-base sm:text-lg py-4 px-8 gap-3",
};

export function WhatsAppButton({
    children = "Chat on WhatsApp",
    message = WHATSAPP_MESSAGES.general,
    variant = "solid",
    size = "md",
    className,
}: {
    children?: React.ReactNode;
    message?: string;
    variant?: Variant;
    size?: keyof typeof SIZES;
    className?: string;
}) {
    return (
        <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Ganges on WhatsApp"
            className={cn(
                "inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 hover:-translate-y-0.5",
                VARIANTS[variant],
                SIZES[size],
                className
            )}
        >
            <WhatsAppIcon className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />
            <span>{children}</span>
        </a>
    );
}
