import { NextRequest, NextResponse } from "next/server";
import { handle } from "@/lib/auth";
import { receiveRawEmail } from "@/lib/mail";

/**
 * Cloudflare Email Routing: cf-worker.js receives an email for the inbox
 * subdomain and passes the raw message here, signed with an HMAC of the body
 * (key JWT_SECRET), so nobody else can add emails to the inbox.
 */
export const POST = handle(async (req: NextRequest) => {
  const secret = process.env.JWT_SECRET;
  const sig = req.headers.get("x-inbound-signature") ?? "";
  if (!secret || !sig) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  const raw = await req.arrayBuffer();
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  const given = Uint8Array.from(sig.match(/../g)?.map((h) => parseInt(h, 16)) ?? []);
  if (!(await crypto.subtle.verify("HMAC", key, given, raw))) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  const result = await receiveRawEmail(raw, {
    from: req.headers.get("x-envelope-from") ?? undefined,
    to: req.headers.get("x-envelope-to") ?? undefined,
  });
  return NextResponse.json({ ok: true, result });
});
