import { NextRequest, NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { listNotifications, markNotificationsRead } from "@/lib/notifications";

export const dynamic = "force-dynamic";

/** The signed-in student's notifications and unread count. */
export const GET = handle(async () => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  return NextResponse.json(await listNotifications(user.id));
});

/** Mark notifications as read: `{ ids: [...] }`, or `{}` for all of them. */
export const POST = handle(async (req: NextRequest) => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as { ids?: unknown };
  const ids = Array.isArray(body.ids) ? body.ids.map(String) : undefined;
  await markNotificationsRead(user.id, ids);
  return NextResponse.json(await listNotifications(user.id));
});
