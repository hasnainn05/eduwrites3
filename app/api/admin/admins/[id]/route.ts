import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import User from "@/models/user-model";
import { isSuperAdmin, requireAdmin } from "@/lib/auth";

/**
 * Remove someone's admin access. Their account (and orders) stay; they
 * become a normal user. You can't remove yourself, only a super admin can
 * remove a super admin, and the last admin can't be removed.
 */
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Not found" }, { status: 404 });
  if (id === admin.id) {
    return NextResponse.json({ message: "You can't remove your own admin access." }, { status: 400 });
  }

  await connectDB();
  const target = await User.findById(id);
  if (!target || !["admin", "super_admin"].includes(target.role)) {
    return NextResponse.json({ message: "Admin not found" }, { status: 404 });
  }
  if (target.role === "super_admin" && !isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can remove a super admin." }, { status: 403 });
  }
  const count = await User.countDocuments({ role: { $in: ["admin", "super_admin"] } });
  if (count <= 1) {
    return NextResponse.json({ message: "You can't remove the last admin." }, { status: 400 });
  }

  target.role = "user";
  await target.save();
  return NextResponse.json({ ok: true });
}
