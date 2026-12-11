import { NextRequest, NextResponse } from "next/server";
import { handle } from "@/lib/auth";
import { checkUnsubscribe, isUnsubscribed, unsubscribe } from "@/lib/mail";

async function emailFrom(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  return checkUnsubscribe(q.get("e") ?? "", q.get("t") ?? "");
}

/** Which address a link is for, and whether it's already unsubscribed. */
export const GET = handle(async (req: NextRequest) => {
  const email = await emailFrom(req);
  if (!email) return NextResponse.json({ message: "Invalid link" }, { status: 400 });
  return NextResponse.json({ email, unsubscribed: await isUnsubscribed(email) });
});

/** Unsubscribe (the page's button, or the mail app's one-click unsubscribe). */
export const POST = handle(async (req: NextRequest) => {
  const email = await emailFrom(req);
  if (!email) return NextResponse.json({ message: "Invalid link" }, { status: 400 });
  await unsubscribe(email);
  return NextResponse.json({ ok: true });
});
