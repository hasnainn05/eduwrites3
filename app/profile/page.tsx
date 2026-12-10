"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Hourglass,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Plus,
  Wallet,
  XCircle,
} from "lucide-react";
import { cn, formatDate, getAvatar, getServiceType } from "@/lib/utils";
import { ProfileSkeleton } from "@/components/ProfileSkeleton";
import { useUserContext } from "@/context/useUserContext";
import { DEMO_BYPASS_AUTH, DEMO_USER, demoOrders } from "@/lib/demoAuth";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { LEVELS, formatMoney } from "@/lib/orderPricing";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import ChangePasswordForm from "@/components/auth/ChangePasswordForm";

type Status = "pending" | "in-progress" | "completed" | "cancelled";

interface FileRef {
  url: string;
  filename: string;
  uploadedAt?: string;
}

interface Order {
  _id: string;
  service: string;
  paperType?: string;
  academicLevel?: string;
  subject?: string;
  wordCount?: number;
  status: Status;
  budget: number;
  deadline: string;
  createdAt?: string;
  updatedAt?: string;
  deliverables?: FileRef[];
}

type TUser = {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  role: string;
  emailVerified?: boolean;
  hasPassword?: boolean;
};

type Tab = "active" | "completed" | "cancelled" | "all";

const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;
const levelLabel = (v?: string) => LEVELS.find((l) => l.value === v)?.label ?? v ?? "";
const dueText = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const STATUS_STYLE: Record<Status, { label: string; className: string }> = {
  // A paid order goes straight to "In progress"; there is no separate
  // "awaiting writer" stage for the student.
  pending: { label: "In progress", className: "bg-blue-50 text-blue-700 ring-blue-200" },
  "in-progress": { label: "In progress", className: "bg-blue-50 text-blue-700 ring-blue-200" },
  completed: { label: "Completed", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  cancelled: { label: "Cancelled", className: "bg-red-50 text-red-700 ring-red-200" },
};

function StatusPill({ status }: { status: Status }) {
  const s = STATUS_STYLE[status] ?? STATUS_STYLE.pending;
  return (
    <span className={cn("whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset", s.className)}>
      {s.label}
    </span>
  );
}

/** Ticks every second; `null` until mounted so server and client match. */
function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Countdown({ deadline, createdAt }: { deadline: string; createdAt?: string }) {
  const now = useNow();
  const end = new Date(deadline).getTime();
  const start = createdAt ? new Date(createdAt).getTime() : end - 7 * 86_400_000;
  const left = now === null ? null : end - now;
  const overdue = left !== null && left <= 0;

  const parts = useMemo(() => {
    const ms = Math.max(left ?? 0, 0);
    const s = Math.floor(ms / 1000);
    return [
      { label: "Days", value: Math.floor(s / 86400) },
      { label: "Hours", value: Math.floor((s % 86400) / 3600) },
      { label: "Min", value: Math.floor((s % 3600) / 60) },
      { label: "Sec", value: s % 60 },
    ];
  }, [left]);

  const progress =
    now === null ? 0 : Math.min(100, Math.max(0, ((now - start) / Math.max(end - start, 1)) * 100));
  const urgent = left !== null && left < 24 * 3_600_000;

  return (
    <div className="rounded-xl bg-secondary/70 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <Hourglass size={13} aria-hidden /> {overdue ? "Deadline reached" : "Time left"}
        </p>
        <p className="text-xs text-muted-foreground">Due {dueText(deadline)}</p>
      </div>
      {overdue ? (
        <p className="mt-2 text-sm font-medium text-ink">
          Your writer is finishing up — files will appear here shortly.
        </p>
      ) : (
        <div className="mt-2.5 grid grid-cols-4 gap-2" aria-live="off">
          {parts.map((p) => (
            <div key={p.label} className="rounded-lg bg-white px-2 py-2 text-center ring-1 ring-border">
              <p
                className={cn(
                  "font-serif text-2xl font-medium leading-none tabular-nums",
                  urgent ? "text-red-600" : "text-ink",
                )}
              >
                {left === null ? "--" : String(p.value).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                {p.label}
              </p>
            </div>
          ))}
        </div>
      )}
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white ring-1 ring-border">
        <div
          className={cn("h-full rounded-full transition-[width] duration-1000", urgent ? "bg-red-500" : "bg-gold")}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const title = order.paperType || getServiceType(order.service) || order.service;
  const meta = [
    order.subject,
    levelLabel(order.academicLevel),
    order.wordCount ? `${order.wordCount.toLocaleString("en-US")} words` : null,
  ].filter(Boolean);
  const files = order.deliverables ?? [];
  const active = order.status === "pending" || order.status === "in-progress";

  return (
    <article className="rounded-2xl border border-border bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink/5 text-ink">
            <FileText size={18} aria-hidden />
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-ink">{title}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {orderNo(order._id)}
              {meta.length > 0 && <> · {meta.join(" · ")}</>}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <StatusPill status={order.status} />
          {order.budget ? (
            <span className="text-sm font-semibold text-ink tabular-nums">{formatMoney(order.budget)}</span>
          ) : null}
        </div>
      </div>

      {active && (
        <div className="mt-4">
          <Countdown deadline={order.deadline} createdAt={order.createdAt} />
        </div>
      )}

      {order.status === "completed" && (
        <div className="mt-4 border-t border-dashed border-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Your files
          </p>
          {files.length > 0 ? (
            <ul className="mt-2 space-y-2">
              {files.map((f, i) => (
                <li
                  key={`${f.filename}-${i}`}
                  className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5"
                >
                  <FileText size={16} className="shrink-0 text-gold" aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{f.filename}</p>
                    {f.uploadedAt && (
                      <p className="text-xs text-muted-foreground">Delivered {formatDate(f.uploadedAt)}</p>
                    )}
                  </div>
                  <a
                    href={f.url}
                    download={f.filename}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-ink-soft"
                  >
                    <Download size={14} aria-hidden /> Download
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              Your files are being prepared and will appear here shortly.
            </p>
          )}
        </div>
      )}
    </article>
  );
}

export default function Profile() {
  const [user, setUserDetail] = useState<TUser | null>(null);
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(1);
  const [tab, setTab] = useState<Tab>("active");
  const { setUser } = useUserContext();
  const [showVerify, setShowVerify] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(3);
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.replace("/login");
    } catch (err) {
      console.log("Error : ", err);
    } finally {
      setLoading(0);
    }
  };

  useEffect(() => {
    let alive = true;
    // `quiet`: refresh in the background without the loading skeleton.
    const load = async (quiet = false) => {
      if (!quiet) setLoading(1);
      try {
        const [meRes, ordersRes] = await Promise.all([
          fetch("/api/auth/me", { credentials: "include", cache: "no-store" }),
          fetch("/api/orders/my", { credentials: "include", cache: "no-store" }),
        ]);
        if (!alive) return;
        // Not signed in, or no database here (demo previews).
        if (!meRes.ok || !ordersRes.ok) {
          if (quiet) return;
          if (DEMO_BYPASS_AUTH) {
            setUserDetail(DEMO_USER);
            setOrders(demoOrders());
            return;
          }
          router.replace("/login?next=/profile");
          return;
        }
        const me = await meRes.json();
        const data = await ordersRes.json();
        if (!alive) return;
        setUserDetail(me?.user);
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load profile", error);
        if (!quiet && DEMO_BYPASS_AUTH) {
          setUserDetail(DEMO_USER);
          setOrders(demoOrders());
        }
      } finally {
        if (!quiet && alive) setLoading(0);
      }
    };
    load();
    // Keep orders up to date: when the tab becomes visible again, when the
    // page is restored from the browser's back/forward cache, and every minute.
    const refresh = () => document.visibilityState === "visible" && load(true);
    const onShow = (e: PageTransitionEvent) => e.persisted && load(true);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", onShow);
    const t = setInterval(refresh, 60_000);
    return () => {
      alive = false;
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", onShow);
      clearInterval(t);
    };
  }, [router]);

  if (loading === 1) return <ProfileSkeleton />;

  const activeOrders = orders.filter((o) => o.status === "pending" || o.status === "in-progress");
  const completedOrders = orders.filter((o) => o.status === "completed");
  const cancelledOrders = orders.filter((o) => o.status === "cancelled");
  const totalSpent = completedOrders.reduce((sum, o) => sum + (o.budget || 0), 0);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "active", label: "In progress", count: activeOrders.length },
    { id: "completed", label: "Completed", count: completedOrders.length },
    { id: "cancelled", label: "Cancelled", count: cancelledOrders.length },
    { id: "all", label: "All", count: orders.length },
  ];
  const visible =
    tab === "active" ? activeOrders : tab === "completed" ? completedOrders : tab === "cancelled" ? cancelledOrders : orders;

  const stats = [
    { label: "In progress", value: String(activeOrders.length), icon: Clock },
    { label: "Completed", value: String(completedOrders.length), icon: CheckCircle2 },
    { label: "Cancelled", value: String(cancelledOrders.length), icon: XCircle },
    { label: "Total spent", value: formatMoney(totalSpent), icon: Wallet },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <section className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl font-semibold text-gold">
            {user?.name ? getAvatar(user.name) : "—"}
          </div>
          <div className="min-w-0">
            <h1 className="truncate font-serif text-2xl font-medium text-ink">
              Hi, {user?.name?.split(" ")[0] ?? "there"}
            </h1>
            <div className="mt-1 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:gap-4">
              {user?.email && (
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Mail size={14} aria-hidden /> <span className="truncate">{user.email}</span>
                </span>
              )}
              {user?.createdAt && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} aria-hidden /> Member since {formatDate(user.createdAt)}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/order"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-ink hover:bg-gold/90 sm:flex-none"
          >
            <Plus size={16} aria-hidden /> New order
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
          >
            {loading === 3 ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} aria-hidden />}
            Sign out
          </button>
        </div>
      </section>

      {user?.emailVerified === false && (
        <section className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-ink">Verify your email</h2>
              <p className="mt-0.5 text-sm text-amber-900">
                Confirm your email address before placing an order, so we can send you updates.
              </p>
            </div>
            {!showVerify && (
              <button
                type="button"
                onClick={() => setShowVerify(true)}
                className="shrink-0 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft"
              >
                Verify now
              </button>
            )}
          </div>
          {showVerify && (
            <div className="mt-4 max-w-md">
              <VerifyEmailForm
                email={user.email}
                sendOnOpen
                onVerified={(u) => {
                  setUser(u);
                  setUserDetail((prev) => (prev ? { ...prev, emailVerified: true } : prev));
                  setShowVerify(false);
                }}
              />
            </div>
          )}
        </section>
      )}

      {/* Stats */}
      <div className="ew-stagger mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="min-w-0 rounded-2xl border border-border bg-white p-3.5 sm:p-4">
              <p className="flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-muted-foreground">
                <Icon size={14} className="hidden shrink-0 sm:block" aria-hidden /> {s.label}
              </p>
              <p className="mt-1.5 truncate font-serif text-lg font-medium text-ink tabular-nums sm:text-2xl">{s.value}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Orders */}
        <section className="min-w-0">
          <div role="tablist" aria-label="Orders" className="grid grid-cols-4 gap-1 rounded-lg bg-secondary p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex min-w-0 items-center justify-center gap-1 whitespace-nowrap rounded-md px-1 py-2 text-[12px] font-semibold transition-colors sm:gap-2 sm:px-3 sm:text-sm",
                  tab === t.id ? "bg-white text-ink shadow-sm" : "text-muted-foreground hover:text-ink",
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "hidden rounded-full px-1.5 text-xs tabular-nums sm:inline",
                    tab === t.id ? "bg-ink text-white" : "bg-white text-muted-foreground",
                  )}
                >
                  {t.count}
                </span>
              </button>
            ))}
          </div>

          <div key={tab} className="ew-stagger mt-4 space-y-3">
            {visible.length > 0 ? (
              visible.map((o) => <OrderCard key={o._id} order={o} />)
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center">
                <FileText size={32} className="mx-auto mb-3 text-muted-foreground/50" aria-hidden />
                <p className="text-muted-foreground">
                  {tab === "completed"
                    ? "No completed orders yet."
                    : tab === "cancelled"
                      ? "No cancelled orders."
                      : tab === "active"
                      ? "No orders in progress."
                      : "You have no orders yet."}
                </p>
                <Link
                  href="/order"
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft"
                >
                  <Plus size={15} aria-hidden /> Place an order
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Side: WhatsApp support */}
        <aside className="lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#25D366]/30 bg-[#25D366]/[0.07] p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]">
              <WhatsAppIcon size={24} className="!text-white" />
            </span>
            <h2 className="mt-3 font-serif text-lg font-medium text-ink">Contact for live chat</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Questions about an order, a revision or your files? Chat with our team on WhatsApp —
              we usually reply within minutes.
            </p>
            <a
              href={whatsappUrl("Hi EduWrites, I have a question about my order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1fb857]"
            >
              <WhatsAppIcon size={18} className="!text-white" /> Chat on WhatsApp
            </a>
            <p className="mt-2 text-center text-xs text-muted-foreground">+44 7490 324140</p>
          </div>

          {!DEMO_BYPASS_AUTH && (
            <div className="mt-4 rounded-2xl border border-border bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 font-semibold text-ink">
                  <KeyRound size={16} aria-hidden /> Password
                </h2>
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-expanded={showPassword}
                  className="text-sm font-semibold text-ink underline underline-offset-4"
                >
                  {showPassword ? "Cancel" : user?.hasPassword === false ? "Set password" : "Change"}
                </button>
              </div>
              {showPassword ? (
                <div className="mt-4">
                  <ChangePasswordForm
                    hasPassword={user?.hasPassword !== false}
                    onDone={() => {
                      setShowPassword(false);
                      setUserDetail((prev) => (prev ? { ...prev, hasPassword: true } : prev));
                    }}
                  />
                </div>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  {user?.hasPassword === false
                    ? "You sign in with Google. You can also set a password."
                    : "Changing it signs you out on your other devices."}
                </p>
              )}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
