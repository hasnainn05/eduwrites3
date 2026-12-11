import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getMessageHtml } from "@/lib/mail";

/**
 * A received email's HTML, for a sandboxed frame: no scripts, no forms, and
 * nothing loaded except images (so the email looks right).
 */
export const GET = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const html = await getMessageHtml(req.nextUrl.searchParams.get("id") ?? "");
  if (html === null) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return new Response(`<base target="_blank">${html}`, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy":
        "sandbox allow-popups allow-popups-to-escape-sandbox; default-src 'none'; img-src data: https: http: cid:; style-src 'unsafe-inline'; font-src data: https:",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
});
