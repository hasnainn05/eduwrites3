import { dealSchema } from "@/lib/deal";
import { NextRequest, NextResponse } from "next/server";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { LEAD_STATUSES, deleteLead, getLead, updateLead, type LeadStatus } from "@/lib/leads";

type Ctx = { params: Promise<{ id: string }> };

export const GET = handle(async (_req: NextRequest, { params }: Ctx) => {
  if (!(await requireAdmin())) return forbidden();
  const lead = await getLead((await params).id);
  return lead ? NextResponse.json(lead) : NextResponse.json({ message: "Lead not found" }, { status: 404 });
});

/** Admin: change status, follow-up date or contact details. */
export const PATCH = handle(async (req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (b.status !== undefined && !LEAD_STATUSES.includes(b.status as LeadStatus)) {
    return NextResponse.json({ message: "Invalid status" }, { status: 400 });
  }
  const deal = dealSchema.optional().safeParse(b.deal);
  if (!deal.success) return NextResponse.json({message:"Check the project details, quote and deadline."},{status:400});
  const lead = await updateLead(
    (await params).id,
    {
      deal: deal.data,
      status: b.status as LeadStatus | undefined,
      followUpAt: b.followUpAt === undefined ? undefined : b.followUpAt ? String(b.followUpAt) : null,
      name: b.name === undefined ? undefined : String(b.name),
      email: b.email === undefined ? undefined : String(b.email),
      phone: b.phone === undefined ? undefined : String(b.phone),
    },
    admin.email,
  );
  return lead ? NextResponse.json(lead) : NextResponse.json({ message: "Lead not found" }, { status: 404 });
});

/** Super admin only: delete a lead and its timeline. */
export const DELETE = handle(async (_req: NextRequest, { params }: Ctx) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can delete leads." }, { status: 403 });
  }
  return (await deleteLead((await params).id))
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ message: "Lead not found" }, { status: 404 });
});
