import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/order-model";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  await connectDB();

  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const orders = await Order.find()
    .populate("user", "email")
    .sort({ createdAt: -1 });

  return NextResponse.json(orders);
}