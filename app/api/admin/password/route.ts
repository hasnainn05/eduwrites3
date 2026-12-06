import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import User from "@/models/user-model";
import { requireAdmin } from "@/lib/auth";

const schema = z.object({
  currentPassword: z.string().optional().default(""),
  newPassword: z.string().min(8, "The new password must be at least 8 characters.").max(128),
});

/** Change the signed-in admin's password. */
export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }

  await connectDB();
  const user = await User.findById(admin.id);
  if (!user) return NextResponse.json({ message: "Not found" }, { status: 404 });

  // Accounts that already have a password must confirm it. (Google-only
  // accounts have none yet and can set one.)
  if (user.password) {
    const ok = await bcrypt.compare(parsed.data.currentPassword, user.password);
    if (!ok) return NextResponse.json({ message: "Your current password is incorrect." }, { status: 400 });
  }

  user.password = await bcrypt.hash(parsed.data.newPassword, 10);
  await user.save();
  return NextResponse.json({ ok: true });
}
