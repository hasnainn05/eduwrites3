import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import CurrencyConfig from "@/models/currency-config-model";
import { requireAdmin, forbidden } from "@/lib/auth";

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { id } = await context.params;
    await connectDB();
    const body = await req.json();

    const updates: Record<string, unknown> = {};
    for (const key of ["name", "symbol", "rateToBase", "isActive", "displayOrder"]) {
      if (key in body) updates[key] = body[key];
    }

    const updated = await CurrencyConfig.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) return NextResponse.json({ message: "Currency not found." }, { status: 404 });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update currency error:", error);
    return NextResponse.json({ message: "Failed to update currency." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { id } = await context.params;
    await connectDB();
    const currency = await CurrencyConfig.findById(id);
    if (!currency) return NextResponse.json({ message: "Currency not found." }, { status: 404 });
    if (currency.isBase) {
      return NextResponse.json({ message: "The base currency cannot be removed." }, { status: 409 });
    }
    await CurrencyConfig.deleteOne({ _id: id });
    return NextResponse.json({ message: "Currency removed." });
  } catch (error) {
    console.error("Delete currency error:", error);
    return NextResponse.json({ message: "Failed to remove currency." }, { status: 500 });
  }
}
