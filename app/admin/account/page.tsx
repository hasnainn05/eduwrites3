"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Check, Eye, EyeOff, KeyRound, Loader2, Monitor, Moon, Palette, ShieldCheck, Sun, Trash2, UserPlus, UserRound } from "lucide-react";
import { useAdminTheme, type AdminTheme } from "@/components/admin/adminTheme";
import { Badge, Panel, adminInput, adminLabel } from "@/components/admin/ui";
import { Card, btn, call } from "@/components/admin/settingsUi";
import { cn, getAvatar } from "@/lib/utils";

type Account = { _id: string; name: string; email: string; role: string; hasPassword: boolean };
type AdminRow = { _id: string; name: string; email: string; role: string; createdAt?: string };

type Tab = "account" | "admins";
const TABS: { id: Tab; label: string }[] = [
  { id: "account", label: "My account" },
  { id: "admins", label: "Admin users" },
];

const THEMES: { id: AdminTheme; label: string; icon: typeof Sun; hint: string }[] = [
  { id: "light", label: "Light", icon: Sun, hint: "White and indigo" },
  { id: "dark", label: "Dark", icon: Moon, hint: "Midnight navy" },
  { id: "system", label: "System", icon: Monitor, hint: "Follow this device" },
];

/** Light / dark theme for the admin panel, remembered on this device. */
function AppearanceCard() {
  const { theme, setTheme } = useAdminTheme();
  return (
    <Card icon={Palette} title="Appearance" description="Choose how the admin panel looks on this device.">
      <div className="grid grid-cols-3 gap-3">
        {THEMES.map((t) => {
          const on = theme === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              aria-pressed={on}
              className={cn(
                "group relative overflow-hidden rounded-xl border p-2 text-left transition-colors",
                on ? "border-[#3d5afe] ring-2 ring-[#3d5afe]/25" : "border-border hover:border-slate-300",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "block h-16 overflow-hidden rounded-lg border",
                  t.id === "dark"
                    ? "border-[#232a45] bg-[#0a0e1c]"
                    : t.id === "light"
                      ? "border-[#e9ecf3] bg-[#f5f6fa]"
                      : "border-[#e9ecf3] bg-[linear-gradient(110deg,#f5f6fa_50%,#0a0e1c_50%)]",
                )}
              >
                <span className="flex h-full gap-1.5 p-1.5">
                  <span className="w-3 rounded bg-[#0b1022]" />
                  <span className="flex flex-1 flex-col gap-1.5">
                    <span className={cn("h-5 rounded", t.id === "dark" ? "bg-[#1e1b4b]" : "bg-[#0b1022]")} />
                    <span className="flex flex-1 gap-1.5">
                      <span className={cn("flex-1 rounded", t.id === "dark" ? "bg-[#121831]" : "bg-white")} />
                      <span className={cn("flex-1 rounded", t.id === "dark" ? "bg-[rgba(99,102,241,0.25)]" : "bg-[#eef2ff]")} />
                    </span>
                  </span>
                </span>
              </span>
              <span className="mt-2 flex items-center gap-1.5 px-1 text-sm font-semibold text-ink">
                <t.icon size={14} /> {t.label}
                {on && <Check size={14} className="ml-auto text-[#3d5afe]" />}
              </span>
              <span className="block px-1 pb-0.5 text-xs text-muted-foreground">{t.hint}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

const roleLabel = (r: string) => (r === "super_admin" ? "Super admin" : "Admin");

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



export default function AdminAccountPage() {
  const [loading, setLoading] = useState(true);
  const [account, setAccount] = useState<Account | null>(null);
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [meId, setMeId] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("account");
  // Only a super admin can remove admins.
  const isSuper = account?.role === "super_admin";

  // Open a tab from the URL hash (e.g. /admin/account#admins).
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
          Please log in as an admin to manage your account.
        </Panel>
      </div>
    );
  }

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Account</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your name, your password and who can use the admin panel.
        </p>
      </div>

      <div role="tablist" aria-label="Account" className="flex gap-1 border-b border-border">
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

          <AppearanceCard />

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
              They can log in with this email and password, then change the password in Account. If the email already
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
