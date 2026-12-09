import { NextResponse } from "next/server";
import { z } from "zod";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { publicUser, updateUser } from "@/lib/users";

export const dynamic = "force-dynamic";

/** The signed-in admin's own profile. */
export const GET = handle(async () => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  return NextResponse.json(publicUser(admin.row));
});

const patchSchema = z.object({ name: z.string().trim().min(2).max(80) });

export const PATCH = handle(async (req: Request) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const parsed = patchSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ message: "Name must be 2–80 characters." }, { status: 400 });
  await updateUser(admin.id, { name: parsed.data.name });
  return NextResponse.json({ ok: true, name: parsed.data.name });
});
