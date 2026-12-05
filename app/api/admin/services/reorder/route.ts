import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Service from "@/models/service-model";
import { requireAdmin, forbidden } from "@/lib/auth";

// POST /api/admin/services/reorder — body { ids: string[] } in display order.
export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { ids } = await req.json();
    if (!Array.isArray(ids)) {
      return NextResponse.json({ message: "ids array required." }, { status: 400 });
    }

    await connectDB();
    await Service.bulkWrite(
      ids.map((id: string, index: number) => ({
        updateOne: { filter: { _id: id }, update: { $set: { displayOrder: index } } },
      }))
    );

    return NextResponse.json({ message: "Reordered." });
  } catch (error) {
    console.error("Reorder error:", error);
    return NextResponse.json({ message: "Failed to reorder." }, { status: 500 });
  }
}
