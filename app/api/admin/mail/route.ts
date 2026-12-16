import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { draftCount, listConversations, unreadCount } from "@/lib/mail";

export const dynamic = "force-dynamic";

/** Admin inbox: conversations (box = inbox | sent | unread | junk | all; junk senders are only in "junk"). */
export const GET = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const q = req.nextUrl.searchParams;
  const box = q.get("box");
  const [conversations, unread, drafts] = await Promise.all([
    listConversations({
      box: box === "sent" || box === "unread" || box === "inbox" || box === "junk" ? box : undefined,
      q: q.get("q") ?? "",
    }),
    unreadCount(),
    draftCount(),
  ]);
  return NextResponse.json({ conversations, unread, drafts });
});
