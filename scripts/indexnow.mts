/**
 * Notify IndexNow (Bing, Yandex, Seznam, Naver and others) about new or
 * changed URLs, so they're recrawled within hours instead of weeks.
 *
 *   npm run seo:indexnow                         # every URL in the live sitemap
 *   npm run seo:indexnow -- --since 2026-12-01   # only URLs with lastmod on/after a date
 *   npm run seo:indexnow -- https://www.ganges.world/blog/some-post   # specific URLs
 *   npm run seo:indexnow -- --dry-run            # show what would be sent
 *
 * Run it AFTER a deploy (the key file and pages must be live). The key file is
 * public/<INDEXNOW_KEY>.txt; it's meant to be public. Override with INDEXNOW_KEY
 * only if you also replace that file.
 */
const SITE = "https://www.ganges.world";
const HOST = "www.ganges.world";
const KEY = process.env.INDEXNOW_KEY || "e8dd5b42980e9065db54eb58e398748f";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const sinceIdx = args.indexOf("--since");
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : undefined;
const explicit = args.filter((a) => a.startsWith("http"));

async function sitemapUrls(): Promise<string[]> {
    const res = await fetch(`${SITE}/sitemap.xml`);
    if (!res.ok) throw new Error(`Couldn't fetch sitemap: ${res.status}`);
    const xml = await res.text();
    const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
        loc: /<loc>(.*?)<\/loc>/.exec(m[1])?.[1] ?? "",
        lastmod: /<lastmod>(.*?)<\/lastmod>/.exec(m[1])?.[1] ?? "",
    }));
    return entries.filter((e) => e.loc && (!since || e.lastmod.slice(0, 10) >= since)).map((e) => e.loc);
}

async function main() {
    const urls = explicit.length ? explicit : await sitemapUrls();
    const valid = urls.filter((u) => u.startsWith(SITE));
    if (valid.length === 0) {
        console.log("No URLs to submit.");
        return;
    }
    const body = { host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: valid.slice(0, 10_000) };
    console.log(`${dryRun ? "[dry run] Would submit" : "Submitting"} ${body.urlList.length} URL(s) to IndexNow`);
    if (dryRun) {
        console.log(body.urlList.join("\n"));
        return;
    }
    const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify(body) });
    // 200 = accepted, 202 = accepted (key validation pending). Others are errors.
    console.log(`IndexNow responded ${res.status} ${res.statusText}`);
    if (res.status >= 400) {
        console.error(await res.text());
        process.exit(1);
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
