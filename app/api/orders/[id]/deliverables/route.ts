import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { addOrderFile, checkUpload, deleteOrderFile, getOrder, getOrderFile } from "@/lib/orders";

type Ctx = { params: Promise<{ id: string }> };

/** Admin uploads a finished file for an order (multipart field "file"). */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const { id } = await params;
  const file = checkUpload((await req.formData()).get("file"));
  if (!file) return NextResponse.json({ message: "No file uploaded" }, { status: 400 });
  if (typeof file === "string") return NextResponse.json({ message: file }, { status: 400 });
  if (!(await getOrder(id))) return NextResponse.json({ message: "Order not found" }, { status: 404 });

  await addOrderFile(id, "deliverable", file);
  return NextResponse.json(await getOrder(id));
});

/** Admin removes a finished file uploaded by mistake (?file=<id>). */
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
