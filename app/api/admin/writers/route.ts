import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Writer from "@/models/writer-model";
import { requireAdmin } from "@/lib/auth";
import { writerSchema } from "./schema";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  await connectDB();
  const writers = await Writer.find().sort({ active: -1, name: 1 });
  return NextResponse.json(writers);
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  const parsed = writerSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  await connectDB();
  const writer = await Writer.create(parsed.data);
  return NextResponse.json(writer, { status: 201 });
}
