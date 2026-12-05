import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import CurrencyConfig from "@/models/currency-config-model";
import { requireAdmin, forbidden } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seedServices";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  await connectDB();
  await ensureSeeded(); // guarantees the base currency exists
  const currencies = await CurrencyConfig.find().sort({ displayOrder: 1, code: 1 }).lean();
  return NextResponse.json(currencies);
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    await connectDB();
    const body = await req.json();
    const code = String(body.code || "").toUpperCase().trim();
    if (!code) return NextResponse.json({ message: "Currency code is required." }, { status: 400 });

    const exists = await CurrencyConfig.findOne({ code }).lean();
    if (exists) return NextResponse.json({ message: "Currency already exists." }, { status: 409 });

    const created = await CurrencyConfig.create({
      code,
      name: body.name,
      symbol: body.symbol || code,
      rateToBase: Number(body.rateToBase) || 1,
      isBase: false,
      isActive: body.isActive ?? true,
      displayOrder: Number(body.displayOrder) || 0,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("Create currency error:", error);
    return NextResponse.json({ message: "Failed to add currency." }, { status: 500 });
  }
}
