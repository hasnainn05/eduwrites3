import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { deleteOrderFile, getOrder, getOrderFile } from "@/lib/orders";

type Ctx = { params: Promise<{ id: string }> };

// Files are delivered with POST /api/orders/<id>/deliveries (files + message
// in one step). This route only removes a file sent by mistake.

/** Super admin removes a delivered file sent by mistake (?file=<id>). */
export const DELETE = handle(async (req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can remove delivered files." }, { status: 403 });
  }
  const { id } = await params;
  const fileId = req.nextUrl.searchParams.get("file") ?? "";
  const file = await getOrderFile(fileId);
  if (!file || file.order_id !== id || file.kind !== "deliverable") {
    return NextResponse.json({ message: "File not found" }, { status: 404 });
  }
  await deleteOrderFile(fileId);
  return NextResponse.json(await getOrder(id));
});
