import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { deleteOrderFile, getOrder, getOrderFile } from "@/lib/orders";

type Ctx = { params: Promise<{ id: string }> };

// Files are delivered with POST /api/orders/<id>/deliveries (files + message
// in one step). This route only removes a file sent by mistake.

/** Admin removes a delivered file uploaded by mistake (?file=<id>). */
export const DELETE = handle(async (req: NextRequest, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const { id } = await params;
  const fileId = req.nextUrl.searchParams.get("file") ?? "";
  const file = await getOrderFile(fileId);
  if (!file || file.order_id !== id || file.kind !== "deliverable") {
    return NextResponse.json({ message: "File not found" }, { status: 404 });
  }
  await deleteOrderFile(fileId);
  return NextResponse.json(await getOrder(id));
});
