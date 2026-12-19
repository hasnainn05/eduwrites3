// Tells search engines (Bing, Yandex, Seznam, Naver...) about pages whose
// text changed, via IndexNow (https://www.indexnow.org). Runs during the
// Cloudflare deploy:
//   node scripts/indexnow.mjs prepare   before deploy: compare the new build with the live site
//   node scripts/indexnow.mjs submit    after deploy: send the changed addresses
// It never fails the deploy: problems are logged and skipped.
//
// "prepare" also sets each page's <lastmod> in the sitemap: today for pages
// whose text changed, the date already published for the others, so search
// engines can trust the dates (Next.js would otherwise stamp every page with
// the build time on every deploy).
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://eduwrites.com";
const APP = ".next/server/app";
const LIST = ".indexnow-urls.json";
const KEY = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, 32);
const UA = "Mozilla/5.0 (compatible; EduWrites-deploy/1.0; +https://eduwrites.com)";

/** Visible text of a page, so that new script hashes don't count as a change. */
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<meta (name|property)="([^"]+)" content="([^"]*)"/gi, " $2=$3 ") // keep titles/descriptions
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** "https://eduwrites.com/fr/about" → ".next/server/app/fr/about.html" (English lives under /en). */
function builtFile(url) {
  const path = new URL(url).pathname.replace(/\/$/, "");
  const lang = path.split("/")[1];
  const inApp = /^(fr|de|es|it|pt|nl|ar|zh|ru|tr|pl|id|sv)$/.test(lang) ? path : `/en${path}`;
  return join(APP, `${inApp}.html`);
}

async function prepare() {
  const sitemap = join(APP, "sitemap.xml.body");
  if (!existsSync(sitemap)) return console.log("[indexnow] no sitemap in the build; skipping");
  const urls = [...readFileSync(sitemap, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const changed = [];
  for (const url of urls) {
    const file = builtFile(url);
    if (!existsSync(file)) continue;
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA } });
      if (res.status === 404 || text(await res.text()) !== text(readFileSync(file, "utf8"))) changed.push(url);
      else if (!res.ok) changed.push(url);
    } catch {
      changed.push(url);
    }
  }
  writeFileSync(LIST, JSON.stringify(changed));
  console.log(`[indexnow] ${changed.length} of ${urls.length} pages new or changed`);
  await fixLastmod(new Set(changed)).catch((err) => console.log("[sitemap] lastmod left as built:", err?.message ?? err));
}

/** The live sitemap's <lastmod> per address. */
async function liveLastmods() {
  const res = await fetch(`${SITE}/sitemap.xml`, { headers: { "User-Agent": UA } });
  if (!res.ok) return new Map();
  const xml = await res.text();
  return new Map([...xml.matchAll(/<url>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>([^<]+)<\/lastmod>[\s\S]*?<\/url>/g)].map((m) => [m[1], m[2]]));
}

/** Rewrite one sitemap's <lastmod>s: changed pages now, others as published. */
function rewrite(xml, changed, live, now) {
  return xml.replace(/<url>([\s\S]*?)<\/url>/g, (block, inner) => {
    const loc = inner.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc) return block;
    const date = changed.has(loc) || !live.has(loc) ? null : live.get(loc);
    if (date === null && !changed.has(loc)) return block; // new to the sitemap: keep the built date
    return block.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${date ?? now}</lastmod>`);
  });
}

/** Every built copy of the sitemap (Next.js output and the files OpenNext deploys). */
function sitemapFiles(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) sitemapFiles(p, out);
    else if (name === "sitemap.xml.cache" || name === "sitemap.xml.body") out.push(p);
  }
  return out;
}

async function fixLastmod(changed) {
  const live = await liveLastmods();
  const now = new Date().toISOString();
  const files = [...sitemapFiles(APP), ...sitemapFiles(".open-next")];
  for (const file of files) {
    const raw = readFileSync(file, "utf8");
    if (file.endsWith(".cache")) {
      const entry = JSON.parse(raw);
      entry.body = rewrite(entry.body, changed, live, now);
      writeFileSync(file, JSON.stringify(entry));
    } else writeFileSync(file, rewrite(raw, changed, live, now));
  }
  const kept = [...live.keys()].filter((u) => !changed.has(u)).length;
  console.log(`[sitemap] lastmod: ${changed.size} set to now, ${kept} kept as published (${files.length} files)`);
}

async function submit() {
  if (!KEY) return console.log("[indexnow] no key file in public/; skipping");
  if (!existsSync(LIST)) return console.log("[indexnow] nothing prepared; skipping");
  const urlList = JSON.parse(readFileSync(LIST, "utf8"));
  if (urlList.length === 0) return console.log("[indexnow] no changed pages");
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8", "User-Agent": UA },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log(`[indexnow] submitted ${urlList.length} addresses: HTTP ${res.status}`);
}

const step = process.argv[2];
await (step === "prepare" ? prepare() : step === "submit" ? submit() : Promise.reject(new Error("prepare|submit")))
  .catch((err) => console.log("[indexnow] skipped:", err?.message ?? err));
