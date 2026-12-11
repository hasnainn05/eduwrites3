"use client";

// Admin → Payments: card payments (Stripe) and the bank transfer accounts.
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { CreditCard, Landmark, Loader2 } from "lucide-react";
import { Badge, adminInput, adminLabel } from "@/components/admin/ui";
import { Card, btn, call } from "@/components/admin/settingsUi";
import { cn } from "@/lib/utils";

type BankAccount = { holder: string; sortCode: string; accountNumber: string; iban: string; bic: string; bank: string };
type BankSettings = { enabled: boolean; gbp: BankAccount; eur: BankAccount };

/** The fields of each account, with an example of what goes in. */
const ACCOUNT_FIELDS: { key: keyof BankAccount; label: string; example: string; gbpOnly?: boolean }[] = [
  { key: "holder", label: "Account holder", example: "e.g. EduWrites Ltd" },
  { key: "sortCode", label: "Sort code", example: "e.g. 60-84-64", gbpOnly: true },
  { key: "accountNumber", label: "Account number", example: "e.g. 73008372", gbpOnly: true },
  { key: "iban", label: "IBAN", example: "e.g. GB54 TRWI 6084 6473 0083 72" },
  { key: "bic", label: "BIC / SWIFT", example: "e.g. TRWIGB2LXXX" },
  { key: "bank", label: "Bank name and address", example: "e.g. Wise Payments Limited, 65 Clifton Street, London EC2A 4JE" },
];

/**
 * Payments: card payments (Stripe, switched on by its key in Cloudflare) and
 * bank transfer to the business account. Super admins edit the bank details.
 */
export default function PaymentsSettings({ isSuper }: { isSuper: boolean }) {
  const [bank, setBank] = useState<BankSettings | null>(null);
  const [saved, setSaved] = useState<BankSettings | null>(null);
  const [cardEnabled, setCardEnabled] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    fetch("/api/admin/payments", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        setBank(d.bank);
        setSaved(d.bank);
        setCardEnabled(Boolean(d.cardEnabled));
      })
      .catch(() => toast.error("Couldn't load payment settings. Please refresh."));
  }, []);
  if (!bank) return <div className="flex h-40 items-center justify-center text-muted-foreground"><Loader2 className="animate-spin" /></div>;
  const dirty = JSON.stringify(bank) !== JSON.stringify(saved);
  const save = async () => {
    setSaving(true);
    try {
      const d = await call("/api/admin/payments", { method: "PUT", body: JSON.stringify(bank) });
      setBank(d.bank);
      setSaved(d.bank);
      toast.success(d.bank.enabled ? "Bank transfer details saved" : "Saved. Bank transfer is off");
    } catch (e: any) {
      toast.error(e?.message || "Couldn't save");
    }
    setSaving(false);
  };
  const accountForm = (id: "gbp" | "eur", title: string, note: string) => (
    <fieldset className="rounded-lg border border-border p-4">
      <legend className="px-1 text-sm font-semibold text-ink">{title}</legend>
      <p className="mb-3 text-xs text-muted-foreground">{note}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {ACCOUNT_FIELDS.filter((f) => id === "gbp" || !f.gbpOnly).map((f) => (
          <div key={f.key} className={f.key === "bank" || f.key === "iban" ? "sm:col-span-2" : undefined}>
            <label htmlFor={`bank-${id}-${f.key}`} className={adminLabel}>
              {f.label}
            </label>
            <input
              id={`bank-${id}-${f.key}`}
              value={bank[id][f.key]}
              disabled={!isSuper}
              placeholder={f.example}
              onChange={(e) => setBank({ ...bank, [id]: { ...bank[id], [f.key]: e.target.value } })}
              className={cn(adminInput, f.key !== "holder" && f.key !== "bank" && "font-mono text-[13px]")}
            />
          </div>
        ))}
      </div>
    </fieldset>
  );
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <Card icon={CreditCard} title="Card payments (Stripe)" description="Cards, Apple Pay, Google Pay and more.">
        <p className="text-sm">
          {cardEnabled ? (
            <Badge tone="completed">On</Badge>
          ) : (
            <Badge tone="neutral">Off</Badge>
          )}{" "}
          <span className="text-muted-foreground">
            {cardEnabled
              ? "Students can pay by card at checkout. Payments are confirmed automatically."
              : "Add STRIPE_SECRET_KEY in Cloudflare to switch card payments on."}
          </span>
        </p>
      </Card>
      <Card
        icon={Landmark}
        title="Bank transfer"
        description="Students transfer to your account (e.g. Wise) and upload the receipt; you confirm it."
      >
        <label className="flex items-center gap-3 text-sm font-medium text-ink">
          <input
            type="checkbox"
            checked={bank.enabled}
            disabled={!isSuper}
            onChange={(e) => setBank({ ...bank, enabled: e.target.checked })}
            className="h-4 w-4 accent-slate-900"
          />
          Offer bank transfer at checkout
        </label>
        <div className="mt-4 grid gap-4">
          {accountForm(
            "gbp",
            "Pound (GBP) account",
            "Shown for £ orders (UK) and $ orders (amount converted to £ at today's rate). Leave empty to offer bank transfer for € orders only.",
          )}
          {accountForm("eur", "Euro (EUR) account", "Shown for € orders (Europe). Leave empty to offer bank transfer for £ and $ orders only.")}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Copy each detail from Wise (Account details for GBP and EUR). Students see them with these labels and a copy
          button for each. For clients abroad, fill in the IBAN and BIC/SWIFT of the GBP account too. Students use their order number as the
          payment reference. These details are stored in your database, not in the website code.
        </p>
        {isSuper ? (
          <button onClick={save} disabled={saving || !dirty} className={cn(btn, "mt-4")}>
            {saving && <Loader2 size={15} className="animate-spin" />} Save bank transfer settings
          </button>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">Only a super admin can change these.</p>
        )}
      </Card>
    </div>
  );
}

