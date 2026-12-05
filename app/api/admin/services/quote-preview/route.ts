import { NextResponse } from "next/server";
import { requireAdmin, forbidden } from "@/lib/auth";
import { computeQuote } from "@/lib/servicePricing";

// POST /api/admin/services/quote-preview
// Body: { service: <draft service object>, input: { level, quantity, deadlineHours?, language?, country? } }
// Lets the admin preview exactly what a customer would be charged, using the
// same server-side calculator — including for unsaved pricing edits.
export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return forbidden();

  try {
    const { service, input } = await req.json();
    if (!service || !input?.level) {
      return NextResponse.json({ message: "service and input.level are required." }, { status: 400 });
    }
    const quote = computeQuote(service, {
      level: input.level,
      quantity: Number(input.quantity) || 0,
      deadlineHours: input.deadlineHours != null ? Number(input.deadlineHours) : undefined,
      language: input.language,
      country: input.country,
    });
    return NextResponse.json(quote);
  } catch (error) {
    console.error("Quote preview error:", error);
    return NextResponse.json({ message: "Failed to compute quote." }, { status: 500 });
  }
}
