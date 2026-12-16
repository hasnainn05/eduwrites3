// Cloudflare entry point: the OpenNext worker, with finished website pages
// kept in Cloudflare's cache at each data centre.
//
// Website pages are prerendered and the same for every visitor (the signed-in
// user, prices and currency are filled in by the browser), so a stored copy
// can be served straight away instead of starting the Next.js server for
// every visit. Only responses Next.js marks as shared-cacheable HTML are
// stored; APIs, the admin panel, files and anything personal never are.
// The cache key includes the deployed version, so a new deploy starts fresh.
import openNext from "./.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

const NOT_A_PAGE = /^\/(api|admin|_next|cdn-cgi)(\/|$)|\.[^/]+$/;
const TTL = 86400; // a day; content only changes with a deploy anyway

function cacheKey(request, env) {
  const url = new URL(request.url);
  const version = env.CF_VERSION_METADATA?.id || "dev";
  // The query string doesn't change a prerendered page (?utm=, ?fbclid=…).
  return new Request(`https://page-cache.eduwrites/${version}/${url.host}${url.pathname}`, { method: "GET" });
}

function cacheable(request) {
  if (request.method !== "GET") return false;
  const url = new URL(request.url);
  if (NOT_A_PAGE.test(url.pathname)) return false;
  // Next.js client navigations ask for a different format (RSC).
  if (request.headers.has("rsc") || request.headers.has("next-router-prefetch") || url.searchParams.has("_rsc")) return false;
  if (request.headers.get("host")?.startsWith("www.")) return false;
  return true;
}

function storable(response) {
  if (response.status !== 200 || response.headers.has("set-cookie")) return false;
  if (!(response.headers.get("content-type") || "").includes("text/html")) return false;
  const cc = response.headers.get("cache-control") || "";
  return /s-maxage=\d+/.test(cc) && !/private|no-store/.test(cc);
}

// Cloudflare Email Routing (Email Workers): an email for the inbox subdomain
// (info@eduwrites.com forwards a copy there) is handed to the app's
// /api/mail/inbound-email inside this Worker, signed so the route knows it
// came from here. The original stays in the Hostinger mailbox either way.
async function receiveEmail(message, env, ctx) {
  const raw = await new Response(message.raw).arrayBuffer();
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.JWT_SECRET || ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = [...new Uint8Array(await crypto.subtle.sign("HMAC", key, raw))].map((b) => b.toString(16).padStart(2, "0")).join("");
  const base = (env.APP_URL || "https://eduwrites.com").replace(/\/$/, "");
  const res = await openNext.fetch(
    new Request(`${base}/api/mail/inbound-email`, {
      method: "POST",
      body: raw,
      headers: { "content-type": "message/rfc822", "x-inbound-signature": sig, "x-envelope-from": message.from, "x-envelope-to": message.to },
    }),
    env,
    ctx,
  );
  if (!res.ok) console.error(`Inbound email from ${message.from} not saved: ${res.status} ${(await res.text()).slice(0, 300)}`);
}

export default {
  async email(message, env, ctx) {
    await receiveEmail(message, env, ctx);
  },

  async fetch(request, env, ctx) {
    if (!cacheable(request)) return openNext.fetch(request, env, ctx);
    const cache = caches.default;
    const key = cacheKey(request, env);
    const hit = await cache.match(key).catch(() => null);
    if (hit) {
      const res = new Response(hit.body, hit);
      res.headers.set("x-edge-cache", "HIT");
      return res;
    }
    const response = await openNext.fetch(request, env, ctx);
    if (!storable(response)) return response;
    const copy = new Response(response.clone().body, response);
    copy.headers.set("cache-control", `public, max-age=0, s-maxage=${TTL}`);
    ctx.waitUntil(cache.put(key, copy).catch(() => {}));
    const res = new Response(response.body, response);
    res.headers.set("x-edge-cache", "MISS");
    return res;
  },
};
