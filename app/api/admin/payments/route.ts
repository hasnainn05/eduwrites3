import { NextResponse } from "next/server";
import { z } from "zod";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { BANK_DETAILS_MAX, getBankSettings, saveBankSettings } from "@/lib/bankTransfer";
import { stripeEnabled } from "@/lib/stripe";

export const dynamic = "force-dynamic";

/** Admin: payment settings (bank transfer details) and whether card payments are on. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json({ bank: await getBankSettings(), cardEnabled: stripeEnabled() });
});

const schema = z.object({
  enabled: z.boolean(),
  usd: z.string().max(BANK_DETAILS_MAX),
  eur: z.string().max(BANK_DETAILS_MAX),
});

/** Super admin: save the bank transfer details. */
export const PUT = handle(async (req: Request) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can change payment settings." }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ message: "Invalid settings" }, { status: 400 });
  const s = { enabled: parsed.data.enabled, usd: parsed.data.usd.trim(), eur: parsed.data.eur.trim() };
  if (s.enabled && !s.usd && !s.eur) {
    return NextResponse.json({ message: "Add the account details for at least one currency." }, { status: 400 });
  }
  await saveBankSettings(s, admin.email);
  return NextResponse.json({ bank: s, cardEnabled: stripeEnabled() });
});
