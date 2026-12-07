/** "Last updated" line with a machine-readable date. `date` is YYYY-MM-DD. */
export function LastUpdated({ date, className = "" }: { date: string; className?: string }) {
    const label = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
    return (
        <p className={`text-sm text-navy/60 ${className}`}>
            Last updated: <time dateTime={date}>{label}</time>
        </p>
    );
}
