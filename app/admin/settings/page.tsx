"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { CreditCard, Eye, EyeOff, KeyRound, Landmark, Loader2, ShieldCheck, Trash2, UserPlus, UserRound } from "lucide-react";
import { Badge, Panel, adminInput, adminLabel } from "@/components/admin/ui";
import { cn, getAvatar } from "@/lib/utils";

type Account = { _id: string; name: string; email: string; role: string; hasPassword: boolean };
type AdminRow = { _id: string; name: string; email: string; role: string; createdAt?: string };

type Tab = "account" | "admins" | "payments";
const TABS: { id: Tab; label: string }[] = [
  { id: "account", label: "My account" },
  { id: "admins", label: "Admin users" },
  { id: "payments", label: "Payments" },
];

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
function PaymentsTab({ isSuper }: { isSuper: boolean }) {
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

const roleLabel = (r: string) => (r === "super_admin" ? "Super admin" : "Admin");

/** Call an admin API; throws with the server's message on failure. */
async function call(url: string, init: RequestInit): Promise<any> {
  const res = await fetch(url, { ...init, credentials: "include", headers: { "Content-Type": "application/json" } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || "Something went wrong");
  return data;
}

function Card({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof UserRound;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Panel className="overflow-hidden">
      <div className="flex items-start gap-3 border-b border-border px-5 py-4">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
          <Icon size={18} />
        </span>
        <div>
          <h2 className="font-semibold text-ink">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="p-5">{children}</div>
    </Panel>
  );
}

function PasswordInput({
  id,
  value,
  onChange,
  autoComplete,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className={cn(adminInput, "pr-10")}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-muted-foreground hover:text-ink"
      >
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}

const btn =
  "inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50";

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [account, setAccount] = useState<Account | null>(null);
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [meId, setMeId] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("account");
  // Only a super admin can remove admins.
  const isSuper = account?.role === "super_admin";

  // Open a tab from the URL hash (e.g. /admin/settings#admins).
  useEffect(() => {
    const h = window.location.hash.replace("#", "") as Tab;
    if (TABS.some((t) => t.id === h)) setTab(h);
  }, []);
  const pickTab = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
  };

  const [name, setName] = useState("");
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    (async () => {
      try {
        const [a, l] = await Promise.all([
          fetch("/api/admin/account", { credentials: "include" }),
          fetch("/api/admin/admins", { credentials: "include" }),
        ]);
        if (a.ok && l.ok) {
          const acc = await a.json();
          const list = await l.json();
          setAccount(acc);
          setName(acc.name);
          setAdmins(list.admins);
          setMeId(list.me);
          return;
        }
      } catch {
        toast.error("Couldn't load your settings. Please refresh the page.");
      }
    })().finally(() => setLoading(false));
  }, []);

  const saveName = async () => {
    setBusy("name");
    try {
      await call("/api/admin/account", { method: "PATCH", body: JSON.stringify({ name }) });
      setAccount((a) => (a ? { ...a, name } : a));
      setAdmins((list) => list.map((x) => (x._id === meId ? { ...x, name } : x)));
      toast.success("Name updated");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const changePassword = async () => {
    if (pw.next.length < 6) return toast.error("The new password must be at least 6 characters.");
    if (pw.next !== pw.confirm) return toast.error("The new passwords don't match.");
    if (account?.hasPassword && !pw.current) return toast.error("Enter your current password.");
    setBusy("pw");
    try {
      await call("/api/auth/password", {
        method: "POST",
        body: JSON.stringify({ currentPassword: pw.current, newPassword: pw.next, scope: "admin" }),
      });
      setPw({ current: "", next: "", confirm: "" });
      setAccount((a) => (a ? { ...a, hasPassword: true } : a));
      toast.success("Password changed");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const addAdmin = async () => {
    if (newAdmin.name.trim().length < 2) return toast.error("Enter a name.");
    if (!/^\S+@\S+\.\S+$/.test(newAdmin.email)) return toast.error("Enter a valid email address.");
    if (newAdmin.password.length < 6) return toast.error("The password must be at least 6 characters.");
    if (admins.some((a) => a.email.toLowerCase() === newAdmin.email.trim().toLowerCase())) {
      return toast.error("This person is already an admin.");
    }
    setBusy("add");
    try {
      const data = await call("/api/admin/admins", { method: "POST", body: JSON.stringify(newAdmin) });
      const row: AdminRow = data.admin;
      setAdmins((list) => [...list, row]);
      setNewAdmin({ name: "", email: "", password: "" });
      toast.success(
        data.promoted ? `${row.name} already had an account and is now an admin` : `${row.name} added as an admin`,
      );
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const removeAdmin = async (row: AdminRow) => {
    if (
      !confirm(`Remove admin access for ${row.name}? Their account stays, but they can no longer open the admin panel.`)
    )
      return;
    setBusy(row._id);
    try {
      await call(`/api/admin/admins/${row._id}`, { method: "DELETE" });
      setAdmins((list) => list.filter((x) => x._id !== row._id));
      toast.success(`${row.name} is no longer an admin`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (!account) {
    return (
      <div className="p-6">
        <Panel className="p-8 text-center text-sm text-muted-foreground">
          Please log in as an admin to manage settings.
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your account, your password and who can use the admin panel.
        </p>
      </div>

      <div role="tablist" aria-label="Settings" className="flex gap-1 border-b border-border">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => pickTab(t.id)}
            className={cn(
              "-mb-px border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors",
              tab === t.id
                ? "border-slate-900 text-slate-900"
                : "border-transparent text-slate-500 hover:text-slate-900",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "account" && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {/* My account */}
          <Card icon={UserRound} title="My account" description="Your name as other admins see it.">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#2bc0ff] to-[#3d5afe] text-sm font-semibold text-white">
                {getAvatar(account.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{account.name}</p>
                <p className="truncate text-sm text-muted-foreground">{account.email}</p>
              </div>
              <span className="ml-auto">
                <Badge tone="neutral">{roleLabel(account.role)}</Badge>
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="acc-name" className={adminLabel}>
                  Name
                </label>
                <input id="acc-name" value={name} onChange={(e) => setName(e.target.value)} className={adminInput} />
              </div>
              <div>
                <label htmlFor="acc-email" className={adminLabel}>
                  Email
                </label>
                <input
                  id="acc-email"
                  value={account.email}
                  disabled
                  className={cn(adminInput, "bg-slate-50 text-muted-foreground")}
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={saveName}
                disabled={busy !== null || name.trim() === account.name || name.trim().length < 2}
                className={btn}
              >
                {busy === "name" && <Loader2 size={15} className="animate-spin" />} Save changes
              </button>
            </div>
          </Card>

          {/* Password */}
          <Card
            icon={KeyRound}
            title="Change password"
            description={
              account.hasPassword
                ? "Use at least 6 characters."
                : "You signed in with Google — set a password to also log in with email."
            }
          >
            <div className="grid gap-4">
              {account.hasPassword && (
                <div>
                  <label htmlFor="pw-current" className={adminLabel}>
                    Current password
                  </label>
                  <PasswordInput
                    id="pw-current"
                    value={pw.current}
                    onChange={(v) => setPw({ ...pw, current: v })}
                    autoComplete="current-password"
                  />
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pw-next" className={adminLabel}>
                    New password
                  </label>
                  <PasswordInput
                    id="pw-next"
                    value={pw.next}
                    onChange={(v) => setPw({ ...pw, next: v })}
                    autoComplete="new-password"
                  />
                </div>
                <div>
                  <label htmlFor="pw-confirm" className={adminLabel}>
                    Confirm new password
                  </label>
                  <PasswordInput
                    id="pw-confirm"
                    value={pw.confirm}
                    onChange={(v) => setPw({ ...pw, confirm: v })}
                    autoComplete="new-password"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button onClick={changePassword} disabled={busy !== null || !pw.next} className={btn}>
                {busy === "pw" && <Loader2 size={15} className="animate-spin" />} Update password
              </button>
            </div>
          </Card>
        </div>
      )}

      {/* Admins */}
      {tab === "payments" && <PaymentsTab isSuper={isSuper} />}

      {tab === "admins" && (
        <Card
          icon={ShieldCheck}
          title="Admin users"
          description="Everyone here can open the admin panel and manage orders."
        >
          <ul className="divide-y divide-border rounded-lg border border-border">
            {admins.map((a) => (
              <li key={a._id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                  {getAvatar(a.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">
                    {a.name} {a._id === meId && <span className="font-normal text-muted-foreground">(you)</span>}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{a.email}</p>
                </div>
                <Badge tone="neutral">{roleLabel(a.role)}</Badge>
                {isSuper && a._id !== meId && (
                  <button
                    onClick={() => removeAdmin(a)}
                    disabled={busy !== null}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-red-600 hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
                  >
                    {busy === a._id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />} Remove
                  </button>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              <UserPlus size={16} /> Add an admin
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              They can log in with this email and password, then change the password in Settings. If the email already
              has an EduWrites account, it is upgraded to admin and keeps its own password.
            </p>
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-end">
              <div>
                <label htmlFor="na-name" className={adminLabel}>
                  Name
                </label>
                <input
                  id="na-name"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                  className={adminInput}
                />
              </div>
              <div>
                <label htmlFor="na-email" className={adminLabel}>
                  Email
                </label>
                <input
                  id="na-email"
                  type="email"
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                  className={adminInput}
                />
              </div>
              <div>
                <label htmlFor="na-pw" className={adminLabel}>
                  Temporary password
                </label>
                <PasswordInput
                  id="na-pw"
                  value={newAdmin.password}
                  onChange={(v) => setNewAdmin({ ...newAdmin, password: v })}
                  autoComplete="new-password"
                />
              </div>
              <button onClick={addAdmin} disabled={busy !== null} className={btn}>
                {busy === "add" ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />} Add admin
              </button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
