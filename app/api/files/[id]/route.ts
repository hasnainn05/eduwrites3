import { NextRequest, NextResponse } from "next/server";
import { getUserFromToken, handle, requireAdmin, unauthorized } from "@/lib/auth";
import { getOrderFile } from "@/lib/orders";
import { getFiles } from "@/lib/db";

/**
 * Download an order file. Only the student who placed the order and admins
 * can open it; files are never public.
 */
export const GET = handle(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const [student, admin] = await Promise.all([getUserFromToken("user"), requireAdmin()]);
  if (!student && !admin) return unauthorized();
  const file = await getOrderFile((await params).id);
  if (!file || (!admin && (file.owner_id !== student?.id || file.order_deleted_at))) {
    return NextResponse.json({ message: "File not found" }, { status: 404 });
  }
  const object = await (await getFiles()).get(file.r2_key);
  if (!object) return NextResponse.json({ message: "File not found" }, { status: 404 });

  const ascii = file.filename.replace(/[^\x20-\x7e]/g, "_").replace(/"/g, "'");
  return new Response(object.body, {
    headers: {
      "Content-Type": file.content_type || "application/octet-stream",
      "Content-Length": String(object.size),
      "Content-Disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(file.filename)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
