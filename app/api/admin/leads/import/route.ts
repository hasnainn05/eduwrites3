import { NextResponse } from "next/server";
import { forbidden, handle, requireAdmin } from "@/lib/auth";
import { importLeads, type LeadInput } from "@/lib/leads";

/**
 * Admin: import leads from an uploaded file. The browser reads the file
 * (Meta's CSV export) and sends the rows here as JSON, up to 2,000 at a time.
 */
export const POST = handle(async (req: Request) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as { rows?: unknown };
  if (!Array.isArray(b.rows) || b.rows.length === 0) {
    return NextResponse.json({ message: "No leads found in the file." }, { status: 400 });
  }
  if (b.rows.length > 2000) {
    return NextResponse.json({ message: "Import at most 2,000 leads at a time." }, { status: 400 });
  }
  const rows = (b.rows as Record<string, unknown>[]).map(
    (r): LeadInput => ({
      name: String(r.name ?? ""),
      email: String(r.email ?? ""),
      phone: String(r.phone ?? ""),
      campaign: String(r.campaign ?? ""),
      adName: String(r.adName ?? ""),
      formName: String(r.formName ?? ""),
      platform: String(r.platform ?? ""),
      externalId: String(r.externalId ?? ""),
      leadAt: r.leadAt ? String(r.leadAt) : undefined,
      answers: Array.isArray(r.answers)
        ? (r.answers as { q?: unknown; a?: unknown }[]).map((x) => ({ q: String(x.q ?? ""), a: String(x.a ?? "") }))
        : [],
    }),
  );
  return NextResponse.json(await importLeads(rows, admin.email));
});
