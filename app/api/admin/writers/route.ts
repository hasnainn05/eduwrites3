import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { createWriter, listWriters } from "@/lib/writers";
import { writerSchema } from "./schema";

export const dynamic = "force-dynamic";

export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json(await listWriters());
});

export const POST = handle(async (req: Request) => {
  if (!(await requireAdmin())) return forbidden();
  const parsed = writerSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  return NextResponse.json(await createWriter(parsed.data), { status: 201 });
});
