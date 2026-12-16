import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { deleteDraft, listDrafts, saveDraft } from "@/lib/mail";

export const dynamic = "force-dynamic";

/** Admin inbox drafts: list. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json({ drafts: await listDrafts() });
});

/** Save a draft: new (no id) or update. Returns the draft. */
export const POST = handle(async (req: NextRequest) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : undefined);
  const draft = await saveDraft(
    { id: str(b.id), to: str(b.to), name: str(b.name), subject: str(b.subject), body: str(b.body), inReplyTo: str(b.inReplyTo) },
    admin.email,
  );
  return NextResponse.json(draft);
});

/** Discard a draft (also done after it's sent). Drafts are not records, so any admin may discard one. */
export const DELETE = handle(async (req: NextRequest) => {
  if (!(await requireAdmin())) return forbidden();
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (id) await deleteDraft(id);
  return NextResponse.json({ ok: true });
});
