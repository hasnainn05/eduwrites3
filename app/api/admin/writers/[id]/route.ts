import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { deleteWriter, updateWriter } from "@/lib/writers";
import { writerSchema } from "../schema";

type Ctx = { params: Promise<{ id: string }> };

export const PATCH = handle(async (req: NextRequest, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  // Only fields actually sent are changed (no defaults filled in).
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const parsed = writerSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  const patch = Object.fromEntries(Object.entries(parsed.data).filter(([k]) => k in body));
  const writer = await updateWriter((await params).id, patch);
  if (!writer) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(writer);
});

export const DELETE = handle(async (_req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can remove writers." }, { status: 403 });
  }
  // Orders keep the writer's name, so past assignments stay readable.
  if (!(await deleteWriter((await params).id))) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
});
