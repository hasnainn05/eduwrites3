import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import PriceChangeLog from "@/models/price-change-log-model";
import { requireAdmin, forbidden } from "@/lib/auth";

// GET /api/admin/services/[id]/history — audit trail for a service.
export async function GET(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  const { id } = await context.params;
  await connectDB();

  const logs = await PriceChangeLog.find({ service: id })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();

  return NextResponse.json(logs);
}
