import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import User from "@/models/user-model";
import { requireAdmin } from "@/lib/auth";

const ADMIN_ROLES = ["admin", "super_admin"];

/** List everyone who can use the admin panel. */
export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  await connectDB();
  const admins = await User.find({ role: { $in: ADMIN_ROLES } })
    .select("name email role createdAt")
    .sort({ createdAt: 1 });
  return NextResponse.json({ me: admin.id, admins });
}

const schema = z.object({
  name: z.string().trim().min(2, "Enter a name.").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: z.string().min(8, "The password must be at least 8 characters.").max(128),
});

/**
 * Add an admin. A new email gets a new account with this password; an
 * existing account is promoted to admin and keeps its own password.
 */
export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  const { name, email, password } = parsed.data;

  await connectDB();
  const existing = await User.findOne({ email });
  if (existing) {
    if (ADMIN_ROLES.includes(existing.role)) {
      return NextResponse.json({ message: "This person is already an admin." }, { status: 409 });
    }
    existing.role = "admin";
    await existing.save();
    return NextResponse.json({ promoted: true, admin: { _id: existing._id, name: existing.name, email, role: "admin" } }, { status: 200 });
  }

  const created = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 10),
    provider: "local",
    role: "admin",
  });
  return NextResponse.json(
    { promoted: false, admin: { _id: created._id, name, email, role: "admin", createdAt: created.createdAt } },
    { status: 201 },
  );
}
