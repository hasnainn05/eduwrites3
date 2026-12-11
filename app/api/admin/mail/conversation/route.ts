import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { deleteConversation, getConversation, markRead } from "@/lib/mail";

export const dynamic = "force-dynamic";

const emailOf = (req: NextRequest) => (req.nextUrl.searchParams.get("email") ?? "").trim().toLowerCase();

/** One conversation; opening it marks it read. */
export const GET = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const email = emailOf(req);
  if (!email) return NextResponse.json({ message: "Missing email" }, { status: 400 });
  await markRead(email);
  return NextResponse.json(await getConversation(email));
});

/** Mark read / unread. */
export const PATCH = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { read?: boolean };
  await markRead(emailOf(req), b.read !== false);
  return NextResponse.json({ ok: true });
});

/** Delete the whole conversation (super admin only, like every delete). */
export const DELETE = handle(async (req: NextRequest) => {
  const admin = await requireAdmin();
  if (!admin || !isSuperAdmin(admin.role)) return forbidden();
  return NextResponse.json({ deleted: await deleteConversation(emailOf(req)) });
});
