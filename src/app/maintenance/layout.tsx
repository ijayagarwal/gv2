import type { Metadata } from "next";

// Internal holding page: reachable, but never indexed.
export const metadata: Metadata = {
    title: "We are upgrading",
    robots: { index: false, follow: false },
};

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
