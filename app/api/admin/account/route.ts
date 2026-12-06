import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import User from "@/models/user-model";
import { requireAdmin } from "@/lib/auth";

/** The signed-in admin's own profile. */
export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  await connectDB();
  const user = await User.findById(admin.id).select("name email role provider password createdAt");
  if (!user) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    provider: user.provider,
    hasPassword: Boolean(user.password),
    createdAt: user.createdAt,
  });
}

const patchSchema = z.object({ name: z.string().trim().min(2).max(80) });

export async function PATCH(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  const parsed = patchSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: "Name must be 2–80 characters." }, { status: 400 });
  }
  await connectDB();
  await User.findByIdAndUpdate(admin.id, { name: parsed.data.name });
  return NextResponse.json({ ok: true, name: parsed.data.name });
}
