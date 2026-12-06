import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Order from "@/models/order-model";
import { requireAdmin } from "@/lib/auth";

const STATUSES = ["pending", "in-progress", "completed", "cancelled"];

type Ctx = { params: Promise<{ id: string }> };

/** Admin: one order with its customer. */
export async function GET(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "Order not found" }, { status: 404 });
  }
  await connectDB();
  const order = await Order.findById(id).populate("user", "email name");
  if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  return NextResponse.json(order);
}

/** Admin: update status and/or the assigned writer. */
export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "Order not found" }, { status: 404 });
  }

  const body = await req.json().catch(() => ({}));
  const update: Record<string, unknown> = {};
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }
    update.status = body.status;
  }
  if (body.assignedWriter !== undefined) {
    update.assignedWriter = String(body.assignedWriter).slice(0, 120);
  }
  if (Object.keys(update).length === 0) {
    return NextResponse.json({ message: "Nothing to update" }, { status: 400 });
  }

  await connectDB();
  const order = await Order.findByIdAndUpdate(id, update, { new: true });
  if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });
  return NextResponse.json(order);
}
