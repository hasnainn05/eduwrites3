import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { listConversations, unreadCount } from "@/lib/mail";

export const dynamic = "force-dynamic";

/** Admin inbox: conversations (box = inbox | sent | unread | all). */
export const GET = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const q = req.nextUrl.searchParams;
  const box = q.get("box");
  const [conversations, unread] = await Promise.all([
    listConversations({
      box: box === "sent" || box === "unread" || box === "inbox" ? box : undefined,
      q: q.get("q") ?? "",
    }),
    unreadCount(),
  ]);
  return NextResponse.json({ conversations, unread });
});
