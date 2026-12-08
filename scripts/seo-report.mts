/**
 * Weekly SEO report from Google Search Console.
 *
 *   npm run seo:report                 # last 7 days vs the 7 days before
 *   npm run seo:report -- --inspect    # also check index status of every tracked URL
 *
 * Needs a Google Cloud service account with read access to the Search Console
 * property (setup steps in README.md → "Search Console report"). Credentials:
 *   GSC_SERVICE_ACCOUNT_JSON  path to the service-account key file, or
 *   GSC_SERVICE_ACCOUNT_KEY   the key file's JSON contents (for CI secrets)
 *   GSC_SITE_URL              property, e.g. "sc-domain:ganges.world" (default)
 *                             or "https://www.ganges.world/"
 *   GSC_QUICK_WIN_MIN_IMPRESSIONS  default 20
 *
 * Output: seo/reports/seo-report-<date>.md, and impressions / clicks /
 * position / last-checked (and "indexed" with --inspect) written into
 * seo/tracker.csv. Uses only Node built-ins (run with Node 22.6+).
 */
import { createSign } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

type Row = { keys: string[]; clicks: number; impressions: number; ctr: number; position: number };
type ServiceAccount = { client_email: string; private_key: string; token_uri?: string };

const ROOT = process.cwd();
const SITE = process.env.GSC_SITE_URL || "sc-domain:ganges.world";
const MIN_IMPRESSIONS = Number(process.env.GSC_QUICK_WIN_MIN_IMPRESSIONS || 20);
const TRACKER = path.join(ROOT, "seo", "tracker.csv");
const REPORT_DIR = path.join(ROOT, "seo", "reports");
const INSPECT = process.argv.includes("--inspect");

function loadCredentials(): ServiceAccount | null {
    const raw = process.env.GSC_SERVICE_ACCOUNT_KEY;
    const file = process.env.GSC_SERVICE_ACCOUNT_JSON || process.env.GOOGLE_APPLICATION_CREDENTIALS;
    if (raw) return JSON.parse(raw) as ServiceAccount;
    if (file && fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8")) as ServiceAccount;
    return null;
}

const b64url = (input: string | Buffer) => Buffer.from(input).toString("base64url");

async function accessToken(sa: ServiceAccount): Promise<string> {
    const now = Math.floor(Date.now() / 1000);
    const tokenUri = sa.token_uri || "https://oauth2.googleapis.com/token";
    const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
    const claims = b64url(
        JSON.stringify({
            iss: sa.client_email,
            scope: "https://www.googleapis.com/auth/webmasters.readonly",
            aud: tokenUri,
            iat: now,
            exp: now + 3600,
        }),
    );
    const signer = createSign("RSA-SHA256");
    signer.update(`${header}.${claims}`);
    const jwt = `${header}.${claims}.${b64url(signer.sign(sa.private_key))}`;
    const res = await fetch(tokenUri, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
    });
    if (!res.ok) throw new Error(`Token request failed: ${res.status} ${await res.text()}`);
    return ((await res.json()) as { access_token: string }).access_token;
}

async function api<T>(token: string, url: string, body: unknown): Promise<T> {
    const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`${url} → ${res.status} ${await res.text()}`);
    return (await res.json()) as T;
}

function query(token: string, startDate: string, endDate: string, dimensions: string[], rowLimit: number): Promise<Row[]> {
    const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`;
    return api<{ rows?: Row[] }>(token, url, { startDate, endDate, dimensions, rowLimit, dataState: "final" }).then((r) => r.rows ?? []);
}

const day = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const pos = (n: number) => n.toFixed(1);
const cell = (s: string) => s.replace(/\|/g, "\\|");

// --- minimal CSV helpers (handles quoted fields) ---
function parseCsv(text: string): string[][] {
    const rows: string[][] = [];
    let row: string[] = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (quoted) {
            if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
            else if (c === '"') quoted = false;
            else field += c;
        } else if (c === '"') quoted = true;
        else if (c === ",") { row.push(field); field = ""; }
        else if (c === "\n" || c === "\r") {
            if (c === "\r" && text[i + 1] === "\n") i++;
            row.push(field); rows.push(row); row = []; field = "";
        } else field += c;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    return rows.filter((r) => r.some((x) => x !== ""));
}
const toCsv = (rows: string[][]) => rows.map((r) => r.map((x) => (/[",\n]/.test(x) ? `"${x.replace(/"/g, '""')}"` : x)).join(",")).join("\n") + "\n";

function printSetupHelp() {
    console.log(`No Search Console credentials found, so no report was generated.

Set GSC_SERVICE_ACCOUNT_JSON (path to a service-account key file) or
GSC_SERVICE_ACCOUNT_KEY (its JSON contents), then run again.
Setup steps: README.md → "Search Console report".`);
}

async function main() {
    const sa = loadCredentials();
    if (!sa) {
        printSetupHelp();
        return;
    }
    const token = await accessToken(sa);

    // Search Console data is final after ~3 days.
    const end = addDays(new Date(), -3);
    const cur = { start: day(addDays(end, -6)), end: day(end) };
    const prev = { start: day(addDays(end, -13)), end: day(addDays(end, -7)) };
    const last28 = { start: day(addDays(end, -27)), end: day(end) };

    const [topQueries, pagesNow, pagesBefore, queryPages, pages28] = await Promise.all([
        query(token, cur.start, cur.end, ["query"], 25),
        query(token, cur.start, cur.end, ["page"], 1000),
        query(token, prev.start, prev.end, ["page"], 1000),
        query(token, cur.start, cur.end, ["query", "page"], 5000),
        query(token, last28.start, last28.end, ["page"], 1000),
    ]);

    const totals = (rows: Row[]) => rows.reduce((t, r) => ({ clicks: t.clicks + r.clicks, impressions: t.impressions + r.impressions }), { clicks: 0, impressions: 0 });
    const tNow = totals(pagesNow);
    const tBefore = totals(pagesBefore);

    const before = new Map(pagesBefore.map((r) => [r.keys[0], r]));
    const deltas = pagesNow
        .map((r) => ({ page: r.keys[0], now: r.clicks, before: before.get(r.keys[0])?.clicks ?? 0, impressions: r.impressions }))
        .concat(pagesBefore.filter((r) => !pagesNow.some((n) => n.keys[0] === r.keys[0])).map((r) => ({ page: r.keys[0], now: 0, before: r.clicks, impressions: 0 })))
        .map((d) => ({ ...d, change: d.now - d.before }));
    const gaining = deltas.filter((d) => d.change > 0).sort((a, b) => b.change - a.change).slice(0, 10);
    const losing = deltas.filter((d) => d.change < 0).sort((a, b) => a.change - b.change).slice(0, 10);

    const quickWins = queryPages
        .filter((r) => r.position >= 8 && r.position <= 20 && r.impressions >= MIN_IMPRESSIONS)
        .sort((a, b) => b.impressions - a.impressions)
        .slice(0, 25);

    const lines: string[] = [
        `# Ganges SEO report: ${cur.start} to ${cur.end}`,
        "",
        `Property: \`${SITE}\`. Compared with ${prev.start} to ${prev.end}. Generated ${day(new Date())}.`,
        "",
        "## Summary",
        "",
        "| | This week | Previous week | Change |",
        "|---|---|---|---|",
        `| Clicks | ${tNow.clicks} | ${tBefore.clicks} | ${tNow.clicks - tBefore.clicks >= 0 ? "+" : ""}${tNow.clicks - tBefore.clicks} |`,
        `| Impressions | ${tNow.impressions} | ${tBefore.impressions} | ${tNow.impressions - tBefore.impressions >= 0 ? "+" : ""}${tNow.impressions - tBefore.impressions} |`,
        "",
        "## Top queries",
        "",
        "| Query | Clicks | Impressions | CTR | Position |",
        "|---|---|---|---|---|",
        ...topQueries.map((r) => `| ${cell(r.keys[0])} | ${r.clicks} | ${r.impressions} | ${pct(r.ctr)} | ${pos(r.position)} |`),
        "",
        "## Pages gaining clicks",
        "",
        "| Page | Clicks now | Before | Change |",
        "|---|---|---|---|",
        ...gaining.map((d) => `| ${d.page} | ${d.now} | ${d.before} | +${d.change} |`),
        "",
        "## Pages losing clicks",
        "",
        "| Page | Clicks now | Before | Change |",
        "|---|---|---|---|",
        ...losing.map((d) => `| ${d.page} | ${d.now} | ${d.before} | ${d.change} |`),
        "",
        `## Quick wins (position 8–20, at least ${MIN_IMPRESSIONS} impressions)`,
        "",
        "Pages already on page 1–2 for these queries. Improve the matching section, title or internal links to push them up.",
        "",
        "| Query | Page | Impressions | Clicks | Position |",
        "|---|---|---|---|---|",
        ...quickWins.map((r) => `| ${cell(r.keys[0])} | ${r.keys[1]} | ${r.impressions} | ${r.clicks} | ${pos(r.position)} |`),
        "",
    ];

    // Update tracker.csv metrics (28-day window) and optionally index status.
    if (fs.existsSync(TRACKER)) {
        const rows = parseCsv(fs.readFileSync(TRACKER, "utf8"));
        const head = rows[0];
        const col = (name: string) => head.indexOf(name);
        const byPage = new Map(pages28.map((r) => [r.keys[0].replace(/\/$/, ""), r]));
        const today = day(new Date());
        let inspected = 0;
        for (const r of rows.slice(1)) {
            const url = r[col("url")].replace(/\/$/, "");
            const m = byPage.get(url);
            r[col("impressions_28d")] = String(m?.impressions ?? 0);
            r[col("clicks_28d")] = String(m?.clicks ?? 0);
            r[col("avg_position_28d")] = m ? pos(m.position) : "";
            r[col("last_checked")] = today;
            if (INSPECT) {
                try {
                    const res = await api<{ inspectionResult?: { indexStatusResult?: { verdict?: string } } }>(
                        token,
                        "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
                        { inspectionUrl: r[col("url")], siteUrl: SITE },
                    );
                    r[col("indexed")] = res.inspectionResult?.indexStatusResult?.verdict === "PASS" ? "Y" : "N";
                    inspected++;
                } catch (err) {
                    console.warn(`Inspection failed for ${r[col("url")]}: ${(err as Error).message}`);
                }
            }
        }
        fs.writeFileSync(TRACKER, toCsv(rows));
        lines.push(`Tracker updated: ${rows.length - 1} URLs${INSPECT ? `, ${inspected} inspected` : ""}.`, "");
    }

    fs.mkdirSync(REPORT_DIR, { recursive: true });
    const out = path.join(REPORT_DIR, `seo-report-${cur.end}.md`);
    fs.writeFileSync(out, lines.join("\n"));
    console.log(lines.join("\n"));
    console.log(`\nSaved ${path.relative(ROOT, out)}`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
