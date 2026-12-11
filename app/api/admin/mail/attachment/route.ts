import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getAttachment } from "@/lib/mail";

/** Download an email attachment. */
export const GET = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const q = req.nextUrl.searchParams;
  const found = await getAttachment(q.get("id") ?? "", q.get("key") ?? "");
  if (!found) return NextResponse.json({ message: "File not found" }, { status: 404 });
  const { att, obj } = found;
  const ascii = att.name.replace(/[^\x20-\x7e]/g, "_").replace(/"/g, "'");
  return new Response(obj.body, {
    headers: {
      "Content-Type": att.type || "application/octet-stream",
      "Content-Length": String(obj.size),
      "Content-Disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(att.name)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
