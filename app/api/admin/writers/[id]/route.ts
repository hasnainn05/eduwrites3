import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Writer from "@/models/writer-model";
import { requireAdmin } from "@/lib/auth";
import { writerSchema } from "../schema";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });
  const parsed = writerSchema.partial().safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  await connectDB();
  const writer = await Writer.findByIdAndUpdate(id, parsed.data, { new: true });
  if (!writer) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(writer);
}

export async function DELETE(_req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });
  await connectDB();
  // Orders keep the writer's name, so past assignments stay readable.
  const writer = await Writer.findByIdAndDelete(id);
  if (!writer) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
