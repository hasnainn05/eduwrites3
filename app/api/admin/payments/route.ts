import { NextResponse } from "next/server";
import { z } from "zod";
import { forbidden, handle, isSuperAdmin, requireAdmin } from "@/lib/auth";
import { BANK_FIELD_MAX, accountUsable, getBankSettings, saveBankSettings } from "@/lib/bankTransfer";
import { stripeEnabled } from "@/lib/stripe";

export const dynamic = "force-dynamic";

/** Admin: payment settings (bank transfer details) and whether card payments are on. */
export const GET = handle(async () => {
  if (!(await requireAdmin())) return forbidden();
  return NextResponse.json({ bank: await getBankSettings(), cardEnabled: stripeEnabled() });
});

const field = z.string().max(BANK_FIELD_MAX);
const accountSchema = z.object({
  holder: field,
  sortCode: field,
  accountNumber: field,
  iban: field,
  bic: field,
  bank: field,
});
const schema = z.object({ enabled: z.boolean(), gbp: accountSchema, eur: accountSchema });

/** Super admin: save the bank transfer details. */
export const PUT = handle(async (req: Request) => {
  const admin = await requireAdmin();
  if (!admin) return forbidden();
  if (!isSuperAdmin(admin.role)) {
    return NextResponse.json({ message: "Only a super admin can change payment settings." }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ message: "Invalid settings" }, { status: 400 });
  const s = parsed.data;
  if (s.enabled && !accountUsable(s.gbp) && !accountUsable(s.eur)) {
    return NextResponse.json(
      { message: "Add at least one account: the account holder, and the IBAN (or the sort code and account number)." },
      { status: 400 },
    );
  }
  const bank = await saveBankSettings(s, admin.email);
  return NextResponse.json({ bank, cardEnabled: stripeEnabled() });
});
