"use client";

import { usePathname } from "next/navigation";
import { pageWhatsAppMessage } from "@/lib/leads";
import { whatsappLink } from "@/lib/site-config";

/** WhatsApp link whose opening message fits the page it is shown on. For parts that appear on every page. */
export function PageWhatsAppLink(props: Omit<React.ComponentProps<"a">, "href" | "target" | "rel">) {
    const pathname = usePathname();
    return <a {...props} href={whatsappLink(pageWhatsAppMessage(pathname))} target="_blank" rel="noopener noreferrer" />;
}
