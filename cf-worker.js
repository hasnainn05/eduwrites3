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
import { syncMailbox } from "./imap-sync.js";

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

async function hmacHex(secret, data) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret || ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = typeof data === "string" ? new TextEncoder().encode(data) : data;
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", key, bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Received emails (from the Hostinger mailbox check below, or Cloudflare
// Email Routing if ever set up) are handed to the app's
// /api/mail/inbound-email inside this Worker, signed with an HMAC of the raw
// message (key JWT_SECRET) so the route knows they came from here.
async function deliverRaw(raw, env, ctx, envelope = {}) {
  const base = (env.APP_URL || "https://eduwrites.com").replace(/\/$/, "");
  const res = await openNext.fetch(
    new Request(`${base}/api/mail/inbound-email`, {
      method: "POST",
      body: raw,
      headers: {
        "content-type": "message/rfc822",
        "x-inbound-signature": await hmacHex(env.JWT_SECRET, raw),
        "x-envelope-from": envelope.from || "",
        "x-envelope-to": envelope.to || "",
      },
    }),
    env,
    ctx,
  );
  if (!res.ok) console.error(`Inbound email not saved: ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res.ok;
}

// "Check now" in Admin → Inbox: the app (after checking the admin login)
// calls this Worker through its service binding with a short-lived signature.
async function internalMailSync(request, env, ctx) {
  const ts = request.headers.get("x-sync-time") || "";
  const sig = request.headers.get("x-sync-signature") || "";
  if (!env.JWT_SECRET || Math.abs(Date.now() - Number(ts)) > 60_000 || sig !== (await hmacHex(env.JWT_SECRET, `mail-sync|${ts}`)))
    return new Response("Forbidden", { status: 403 });
  const result = await syncMailbox(env, (raw) => deliverRaw(raw, env, ctx));
  return Response.json(result);
}

export default {
  async email(message, env, ctx) {
    const raw = await new Response(message.raw).arrayBuffer();
    await deliverRaw(raw, env, ctx, { from: message.from, to: message.to });
  },

  // Every few minutes (wrangler.jsonc "triggers"): copy new emails from the
  // Hostinger mailbox into Admin → Inbox.
  // The handler waits for the check: its connection to Hostinger only lives
  // as long as this event.
  async scheduled(_event, env, ctx) {
    const r = await syncMailbox(env, (raw) => deliverRaw(raw, env, ctx));
    if (!r.ok && r.error) console.error(`Mailbox check failed: ${r.error}`);
    else if (r.ok) console.log(`Mailbox check: ${r.saved} new email(s)`);
  },

  async fetch(request, env, ctx) {
    if (request.method === "POST" && new URL(request.url).pathname === "/__internal/mail-sync") return internalMailSync(request, env, ctx);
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
