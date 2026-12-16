import { NextRequest, NextResponse } from "next/server";
import { handle } from "@/lib/auth";
import { getDB } from "@/lib/db";
import { receiveRawEmail } from "@/lib/mail";

export const dynamic = "force-dynamic";

/**
 * Admin → Inbox, receiving: the GitHub job (.github/workflows/mail-sync.yml,
 * scripts/mail-sync.mjs) reads the Hostinger mailbox over IMAP and talks to
 * this route. (A Worker can't open a connection to imap.hostinger.com: it is
 * on Cloudflare's network, which Workers may not connect to.)
 *
 *   GET            → where the last check stopped ({ validity, lastUid })
 *   POST ?op=email → save one raw email (message/rfc822 body)
 *   POST ?op=report→ record the outcome of a check (JSON body)
 *
 * Every call is signed: x-sync-time (ms) and x-sync-signature =
 * HMAC-SHA256(MAIL_SYNC_SECRET, `${time}\n${op}\n` + body), within 5 minutes.
 */
const STATE_KEY = "imap_state";
const WINDOW_MS = 5 * 60_000;

async function verified(req: NextRequest, op: string, body: Uint8Array) {
  const secret = process.env.MAIL_SYNC_SECRET;
  const time = req.headers.get("x-sync-time") ?? "";
  const sig = req.headers.get("x-sync-signature") ?? "";
  if (!secret || !sig || !/^\d+$/.test(time) || Math.abs(Date.now() - Number(time)) > WINDOW_MS) return false;
  const head = new TextEncoder().encode(`${time}\n${op}\n`);
  const data = new Uint8Array(head.length + body.length);
  data.set(head);
  data.set(body, head.length);
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  const given = Uint8Array.from(sig.match(/../g)?.map((h) => parseInt(h, 16)) ?? []);
  return crypto.subtle.verify("HMAC", key, given, data);
}

const forbidden = () => NextResponse.json({ message: "Forbidden" }, { status: 403 });

async function readState() {
  const db = await getDB();
  const row = await db.prepare(`SELECT value FROM settings WHERE key = ?`).bind(STATE_KEY).first<{ value: string }>();
  try {
    return row ? (JSON.parse(row.value) as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export const GET = handle(async (req: NextRequest) => {
  if (!(await verified(req, "state", new Uint8Array(0)))) return forbidden();
  const s = await readState();
  return NextResponse.json({ validity: s.validity ?? "", lastUid: Number(s.lastUid ?? 0) });
});

export const POST = handle(async (req: NextRequest) => {
  const op = req.nextUrl.searchParams.get("op") ?? "";
  const body = new Uint8Array(await req.arrayBuffer());
  if (!["email", "report"].includes(op) || !(await verified(req, op, body))) return forbidden();

  if (op === "email") {
    const result = await receiveRawEmail(body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength) as ArrayBuffer, {});
    return NextResponse.json({ ok: true, result });
  }

  const r = JSON.parse(new TextDecoder().decode(body)) as {
    ok?: boolean;
    error?: string | null;
    validity?: string;
    lastUid?: number;
    saved?: number;
    user?: string;
  };
  const prev = await readState();
  const now = new Date().toISOString();
  const next = {
    ...prev,
    lastCheck: now,
    user: String(r.user || prev.user || "info@eduwrites.com").slice(0, 200),
    ...(typeof r.validity === "string" ? { validity: r.validity.slice(0, 50) } : {}),
    ...(Number.isFinite(r.lastUid) ? { lastUid: Number(r.lastUid) } : {}),
    ...(r.ok ? { lastOk: now, error: null, ...(r.saved ? { lastSaved: r.saved } : {}) } : { error: String(r.error || "Unknown error").slice(0, 300) }),
  };
  const db = await getDB();
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_by, updated_at) VALUES (?, ?, 'mail-sync', ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    )
    .bind(STATE_KEY, JSON.stringify(next), now)
    .run();
  return NextResponse.json({ ok: true });
});
