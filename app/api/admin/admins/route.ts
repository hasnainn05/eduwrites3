import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { getDB } from "@/lib/db";
import { createUser, findUserByEmail, updateUser } from "@/lib/users";
import { passwordRule } from "@/validators/auth";

export const dynamic = "force-dynamic";

/** Everyone who can use the admin panel. */
export const GET = handle(async () => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const db = await getDB();
  const { results } = await db
    .prepare(
      `SELECT id, name, email, role, created_at FROM users WHERE role IN ('admin', 'super_admin') ORDER BY created_at`,
    )
    .all<{ id: string; name: string; email: string; role: string; created_at: string }>();
  return NextResponse.json({
    me: admin.id,
    admins: results.map((a) => ({ _id: a.id, name: a.name, email: a.email, role: a.role, createdAt: a.created_at })),
  });
});

const schema = z.object({
  name: z.string().trim().min(2, "Enter a name.").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: passwordRule,
});

/**
 * Add an admin. A new email gets a new account with this password (counted
 * as verified, since an admin vouches for it); an existing account is
 * promoted and keeps its own password.
 */
export const POST = handle(async (req: Request) => {
  if (!(await requireAdmin())) return forbidden();
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  const { name, email, password } = parsed.data;

  const existing = await findUserByEmail(email);
  if (existing) {
    if (existing.role === "admin" || existing.role === "super_admin") {
      return NextResponse.json({ message: "This person is already an admin." }, { status: 409 });
    }
    const promoted = await updateUser(existing.id, { role: "admin" });
    return NextResponse.json({
      promoted: true,
      admin: {
        _id: promoted.id,
        name: promoted.name,
        email: promoted.email,
        role: "admin",
        createdAt: promoted.created_at,
      },
    });
  }
  const created = await createUser({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
    role: "admin",
    emailVerified: true,
  });
  return NextResponse.json(
    { promoted: false, admin: { _id: created.id, name, email, role: "admin", createdAt: created.created_at } },
    { status: 201 },
  );
});
