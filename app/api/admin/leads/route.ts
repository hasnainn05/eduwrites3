import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { createLead, getLead, listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

/** Admin: every lead, newest first. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json(await listLeads());
});

/** Admin: add a lead by hand. */
export const POST = handle(async (req: Request) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  try {
    const r = await createLead(
      {
        name: String(b.name ?? ""),
        email: String(b.email ?? ""),
        phone: String(b.phone ?? ""),
        campaign: String(b.campaign ?? ""),
        answers: [
          {q:"Country",a:String(b.country ?? "").slice(0,80)},
          {q:"Language",a:String(b.language ?? "").slice(0,80)},
          {q:"Note",a:String(b.note ?? "")},
        ].filter(x=>x.a.trim()),
        source: "manual",
      },
      admin.email,
    );
    if (r.duplicate) {
      return NextResponse.json({ message: "This person is already a lead.", id: r.id, duplicate: true }, { status: 409 });
    }
    return NextResponse.json(await getLead(r.id), { status: 201 });
  } catch (e) {
    return NextResponse.json({ message: e instanceof Error ? e.message : "Couldn't add the lead" }, { status: 400 });
  }
});
