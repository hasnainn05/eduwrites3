import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";
import { findUserById, updateUser } from "@/lib/users";

/**
 * Super admin only: remove someone's admin access; they become a normal user
 * and keep their orders. You can't remove yourself, and the last admin can't
 * be removed.
 */
export const DELETE = handle(async (_req: NextRequest, { params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can remove admins." }, { status: 403 });
  }
  if (id === admin.id)
    return NextResponse.json({ message: "You can't remove your own admin access." }, { status: 400 });

  const target = await findUserById(id);
  if (!target || (target.role !== "admin" && target.role !== "super_admin")) {
    return NextResponse.json({ message: "Admin not found" }, { status: 404 });
  }
  const db = await getDB();
  const count = await db
    .prepare(`SELECT COUNT(*) AS n FROM users WHERE role IN ('admin', 'super_admin')`)
    .first<{ n: number }>();
  if ((count?.n ?? 0) <= 1) return NextResponse.json({ message: "You can't remove the last admin." }, { status: 400 });

  // Sign them out everywhere so the old session can't keep admin access.
  await updateUser(id, { role: "user", bumpTokenVersion: true });
  return NextResponse.json({ ok: true });
});
