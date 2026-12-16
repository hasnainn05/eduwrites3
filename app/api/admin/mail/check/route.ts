import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";

export const dynamic = "force-dynamic";

type State = { lastCheck?: string; lastOk?: string; error?: string | null };

async function status() {
  const db = await getDB();
  const row = await db.prepare(`SELECT value FROM settings WHERE key = 'imap_state'`).first<{ value: string }>();
  let s: State = {};
  try {
    s = row ? (JSON.parse(row.value) as State) : {};
  } catch {
    /* empty */
  }
  return {
    configured: Boolean(process.env.IMAP_PASSWORD),
    user: process.env.IMAP_USER || "info@eduwrites.com",
    lastCheck: s.lastCheck ?? null,
    lastOk: s.lastOk ?? null,
    error: s.error ?? null,
  };
}

/** Admin inbox: when the Hostinger mailbox was last checked, and any problem. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json(await status());
});

/** "Check now": ask the Worker (imap-sync.js, via cf-worker.js) to check the mailbox at once. */
export const POST = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  if (!process.env.IMAP_PASSWORD) return NextResponse.json({ ...(await status()), result: { ok: false } });
  const { env } = await getCloudflareContext({ async: true });
  const self = (env as unknown as { WORKER_SELF_REFERENCE?: { fetch: (r: Request) => Promise<Response> } }).WORKER_SELF_REFERENCE;
  const secret = process.env.JWT_SECRET ?? "";
  const ts = String(Date.now());
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = [...new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`mail-sync|${ts}`)))]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  const req = new Request(`${(process.env.APP_URL || "https://eduwrites.com").replace(/\/$/, "")}/__internal/mail-sync`, {
    method: "POST",
    headers: { "x-sync-time": ts, "x-sync-signature": sig },
  });
  const res = await (self ? self.fetch(req) : fetch(req));
  const result = await res.json().catch(() => ({ ok: false, error: `Check failed (${res.status})` }));
  return NextResponse.json({ ...(await status()), result });
});
