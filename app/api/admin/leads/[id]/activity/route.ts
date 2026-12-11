import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { addActivity } from "@/lib/leads";

type Ctx = { params: Promise<{ id: string }> };

/** Admin: add a note, or record a WhatsApp chat opened from the lead page. */
export const POST = handle(async (req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { type?: string; text?: string };
  const type = b.type === "whatsapp" ? "whatsapp" : "note";
  const text = String(b.text ?? "").trim().slice(0, 5000);
  if (type === "note" && !text) return NextResponse.json({ message: "Write a note first." }, { status: 400 });
  const lead = await addActivity((await params).id, type, text || "WhatsApp chat opened", admin.email);
  return lead ? NextResponse.json(lead) : NextResponse.json({ message: "Lead not found" }, { status: 404 });
});
