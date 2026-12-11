"use client";

import { useAdminActivity } from "@/components/admin/AdminActivity";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  ChevronRight,
  Eye,
  Hourglass,
  ListOrdered,
  Globe,
  UserPlus,
  Clock,
  Contact,
  Loader2,
  Wallet,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/admin/ui";
import { useNow } from "@/components/admin/orderBits";
import type { BarDatum } from "@/components/admin/BarChart";
import BarChart from "@/components/admin/BarChart";
import { Sparkline } from "@/components/admin/AreaChart";
import { useAdminTheme } from "@/components/admin/adminTheme";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/orderPricing";
import {
  STATUS_META,
  isPaid,
  paidAmount,
  isActive,
  isOpen,
  loadAdminOrders,
  orderNo,
  type AdminOrder,
  type OrderStatus,
} from "@/lib/adminOrders";

type Period = "month" | "30d" | "year" | "all";
type Metric = "revenue" | "orders" | "visits" | "signups";
const METRICS: { id: Metric; label: string }[] = [
  { id: "revenue", label: "Revenue" },
  { id: "orders", label: "Orders" },
  { id: "visits", label: "Visits" },
  { id: "signups", label: "Sign-ups" },
];

type Traffic = {
  signups: { at: string; verified: boolean; ordered: boolean }[];
  total: number;
  visits: { at: string; visits: number; views: number }[] | null;
  visitsError?: string;
};

const PERIODS: { id: Period; label: string }[] = [
  { id: "month", label: "This month" },
  { id: "30d", label: "Last 30 days" },
  { id: "year", label: "This year" },
  { id: "all", label: "All time" },
];

const DAY = 86_400_000;
const created = (o: AdminOrder) => new Date(o.createdAt ?? 0).getTime();
const startOfDay = (t: number) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

/** [start, end) of the selected period, the one before it, and chart buckets. */
function periodWindow(p: Period, now: number, orders: AdminOrder[]) {
  const d = new Date(now);
  if (p === "month") {
    const start = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
    const prevStart = new Date(d.getFullYear(), d.getMonth() - 1, 1).getTime();
    const days = d.getDate();
    const buckets = Array.from({ length: days }, (_, i) => {
      const s = start + i * DAY;
      const day = new Date(s);
      return {
        start: s,
        end: s + DAY,
        label: String(day.getDate()),
        title: day.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      };
    });
    return {
      start,
      end: now + 1,
      prevStart,
      prevEnd: prevStart + (now - start),
      buckets,
      compare: "vs. same days last month",
    };
  }
  if (p === "30d") {
    const start = startOfDay(now) - 29 * DAY;
    const buckets = Array.from({ length: 30 }, (_, i) => {
      const s = start + i * DAY;
      const day = new Date(s);
      return {
        start: s,
        end: s + DAY,
        label: String(day.getDate()),
        title: day.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      };
    });
    return {
      start,
      end: now + 1,
      prevStart: start - 30 * DAY,
      prevEnd: start,
      buckets,
      compare: "vs. previous 30 days",
    };
  }
  const monthBuckets = (fromYear: number, fromMonth: number, count: number) =>
    Array.from({ length: count }, (_, i) => {
      const s = new Date(fromYear, fromMonth + i, 1);
      const e = new Date(fromYear, fromMonth + i + 1, 1);
      return {
        start: s.getTime(),
        end: e.getTime(),
        label: s.toLocaleDateString("en-US", { month: "short" }),
        title: s.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      };
    });
  if (p === "year") {
    const start = new Date(d.getFullYear(), 0, 1).getTime();
    const prevStart = new Date(d.getFullYear() - 1, 0, 1).getTime();
    const prevEnd = new Date(d.getFullYear() - 1, d.getMonth(), d.getDate() + 1).getTime();
    return {
      start,
      end: now + 1,
      prevStart,
      prevEnd,
      buckets: monthBuckets(d.getFullYear(), 0, d.getMonth() + 1),
      compare: "vs. same period last year",
    };
  }
  // All time: monthly, from the first order (max 24 months).
  const first = orders.length ? Math.min(...orders.map(created)) : now;
  const f = new Date(first);
  let months = (d.getFullYear() - f.getFullYear()) * 12 + (d.getMonth() - f.getMonth()) + 1;
  months = Math.min(Math.max(months, 1), 24);
  const from = new Date(d.getFullYear(), d.getMonth() - months + 1, 1);
  return {
    start: 0,
    end: now + 1,
    prevStart: 0,
    prevEnd: 0,
    buckets: monthBuckets(from.getFullYear(), from.getMonth(), months),
    compare: "",
  };
}

function Delta({ now, prev, label, onDark }: { now: number; prev: number | null; label?: string; onDark?: boolean }) {
  if (prev === null || prev === 0) return null; // nothing to compare against
  const pct = ((now - prev) / prev) * 100;
  const up = pct >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      title={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        onDark
          ? up
            ? "bg-emerald-400/15 text-emerald-300"
            : "bg-rose-400/15 text-rose-300"
          : up
            ? "bg-[var(--ov-green-bg)] text-[var(--ov-green-fg)]"
            : "bg-rose-500/10 text-rose-500",
      )}
    >
      <Icon size={12} aria-hidden />
      {Math.abs(pct) >= 1000 ? "999+" : Math.abs(pct).toFixed(0)}%
    </span>
  );
}

type Tint = "indigo" | "violet" | "green" | "cyan" | "rose";

/** A coloured bento tile: label, big number, one line of context. */
function Tile({
  tint,
  label,
  value,
  sub,
  delta,
  icon: Icon,
  href,
}: {
  tint: Tint;
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  delta?: React.ReactNode;
  icon: typeof Wallet;
  href?: string;
}) {
  const inner = (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-1.5 text-xs font-medium" style={{ color: `var(--ov-${tint}-fg)` }}>
          <Icon size={13} aria-hidden className="shrink-0" />
          <span className="truncate">{label}</span>
        </p>
        {delta}
      </div>
      <p className="mt-1.5 text-[20px] font-bold leading-none tracking-tight text-[var(--ov-text)] tabular-nums sm:text-[24px]">{value}</p>
      {sub && <p className="mt-1.5 truncate text-[11px] text-[var(--ov-muted)]">{sub}</p>}
    </>
  );
  const cls = "block min-w-0 rounded-[14px] border border-[var(--ov-border)] p-3 transition-transform sm:px-3.5";
  const style = { background: `linear-gradient(var(--ov-${tint}-bg), var(--ov-${tint}-bg)), var(--ov-card)` };
  return href ? (
    <Link href={href} className={cn(cls, "hover:-translate-y-0.5")} style={style}>
      {inner}
    </Link>
  ) : (
    <div className={cls} style={style}>
      {inner}
    </div>
  );
}

/** A plain bento card with a title row. */
function Card({
  title,
  sub,
  action,
  children,
  className,
}: {
  title: string;
  sub?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("min-w-0 rounded-[16px] border border-[var(--ov-border)] bg-[var(--ov-card)]", className)}
      style={{ boxShadow: "var(--ov-shadow)" }}
    >
      <div className="flex flex-wrap items-start justify-between gap-2 px-4 pb-2.5 pt-3.5 sm:px-5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-[var(--ov-text)]">{title}</h2>
          {sub && <p className="mt-0.5 text-xs text-[var(--ov-muted)]">{sub}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

const STATUS_COLOR: Record<OrderStatus, string> = {
  unpaid: "bg-slate-400",
  pending: "bg-amber-400",
  "in-progress": "bg-[#3d5afe]",
  delivered: "bg-violet-500",
  revision: "bg-orange-400",
  completed: "bg-emerald-500",
  cancelled: "bg-slate-300",
};

export default function AdminDashboard() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<Period>("month");
  const [metric, setMetric] = useState<Metric>("revenue");
  const now = useNow();
  const account = useAdminAccount().account;
  const { dark } = useAdminTheme();
  // CRM reminders (new leads, follow-ups due), refreshed with the rest.
  const [leadCounts, setLeadCounts] = useState<{ newLeads: number; followUpsDue: number } | null>(null);

  // Reload whenever an order changes (live refresh).
  const activity = useAdminActivity();
  useEffect(() => {
    fetch("/api/orders/counts", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((c) => c && setLeadCounts({ newLeads: c.newLeads ?? 0, followUpsDue: c.followUpsDue ?? 0 }))
      .catch(() => {});
  }, [activity]);
  useEffect(() => {
    loadAdminOrders().then((data) => {
      // Orders still waiting for payment aren't placed yet: leave them out.
      setOrders(data.filter((o) => o.status !== "unpaid"));
      setLoading(false);
    });
  }, [activity]);

  // Website visits (Cloudflare Web Analytics) and new accounts for the period.
  const [traffic, setTraffic] = useState<Traffic | null>(null);
  const trafficFrom = useMemo(() => {
    const w = periodWindow(period, Date.now(), orders);
    const from = period === "all" ? 0 : Math.min(w.start, w.prevStart);
    return from ? new Date(from).toISOString() : "";
  }, [period, orders]);
  useEffect(() => {
    fetch(`/api/admin/traffic${trafficFrom ? `?from=${encodeURIComponent(trafficFrom)}` : ""}`, {
      credentials: "include",
      cache: "no-store",
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((t) => t && setTraffic(t))
      .catch(() => {});
  }, [trafficFrom, activity]);

  const m = useMemo(() => {
    const w = periodWindow(period, now, orders);
    const inRange = (o: AdminOrder, a: number, b: number) => created(o) >= a && created(o) < b;
    const cur = orders.filter((o) => inRange(o, w.start, w.end));
    const prev = period === "all" ? null : orders.filter((o) => inRange(o, w.prevStart, w.prevEnd));
    const revenue = (list: AdminOrder[]) => list.filter(isPaid).reduce((s, o) => s + paidAmount(o), 0);
    const t = (iso: string) => new Date(iso).getTime();
    const signups = traffic?.signups ?? [];
    const hours = traffic?.visits ?? [];
    const signupsIn = (a: number, b: number) => signups.filter((x) => t(x.at) >= a && t(x.at) < b);
    const visitsIn = (a: number, b: number) =>
      hours.filter((h) => t(h.at) >= a && t(h.at) < b).reduce((acc, h) => ({ visits: acc.visits + h.visits, views: acc.views + h.views }), { visits: 0, views: 0 });
    const series = { revenue: [] as BarDatum[], orders: [] as BarDatum[], visits: [] as BarDatum[], signups: [] as BarDatum[] };
    for (const b of w.buckets) {
      const list = orders.filter((o) => inRange(o, b.start, b.end));
      const base = { label: b.label, title: b.title };
      series.revenue.push({ ...base, value: revenue(list) });
      series.orders.push({ ...base, value: list.length });
      series.visits.push({ ...base, value: visitsIn(b.start, b.end).visits });
      series.signups.push({ ...base, value: signupsIn(b.start, b.end).length });
    }
    const chart = series[metric];
    const su = signupsIn(w.start, w.end);
    const vis = visitsIn(w.start, w.end);
    const active = orders.filter(isActive);
    const open = orders.filter(isOpen);
    return {
      pendingNow: orders.filter((o) => o.status === "pending").length,
      compare: w.compare,
      orders: cur.length,
      ordersPrev: prev ? prev.length : null,
      completed: cur.filter((o) => o.status === "completed").length,
      completedPrev: prev ? prev.filter((o) => o.status === "completed").length : null,
      cancelled: cur.filter((o) => o.status === "cancelled").length,
      cancelledPrev: prev ? prev.filter((o) => o.status === "cancelled").length : null,
      revenue: revenue(cur),
      revenuePrev: prev ? revenue(prev) : null,
      avg: cur.filter(isPaid).length ? revenue(cur) / cur.filter(isPaid).length : 0,
      active: active.length,
      dueToday: active.filter((o) => {
        const ms = new Date(o.deadline).getTime() - now;
        return ms < 24 * 3_600_000;
      }).length,
      chart,
      series,
      visits: vis.visits,
      views: vis.views,
      visitsPrev: prev ? visitsIn(w.prevStart, w.prevEnd).visits : null,
      signups: su.length,
      signupsPrev: prev ? signupsIn(w.prevStart, w.prevEnd).length : null,
      signupsOrdered: su.filter((x) => x.ordered).length,
      signupsVerified: su.filter((x) => x.verified).length,
      byStatus: (Object.keys(STATUS_META) as OrderStatus[]).filter((s) => s !== "unpaid").map((s) => ({
        status: s,
        count: cur.filter((o) => o.status === s).length,
      })),
      recent: [...cur].sort((a, b) => created(b) - created(a)).slice(0, 7),
      queue: [...open].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()).slice(0, 5),
    };
  }, [orders, period, metric, now, traffic]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const periodLabel = PERIODS.find((p) => p.id === period)!.label.toLowerCase();
  const statusTotal = m.byStatus.reduce((s, x) => s + x.count, 0);
  const hour = new Date(now).getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const firstName = (account?.name || "").trim().split(/\s+/)[0];
  const hasVisits = Boolean(traffic?.visits);
  const unit = (v: number, one: string, many: string) => `${v.toLocaleString("en-GB")} ${v === 1 ? one : many}`;
  const chartFormat =
    metric === "revenue"
      ? formatMoney
      : (v: number) =>
          metric === "orders" ? unit(v, "order", "orders") : metric === "visits" ? unit(v, "visit", "visits") : unit(v, "sign-up", "sign-ups");
  const chartTotal = m.chart.reduce((s, d) => s + d.value, 0);
  const money = formatMoney(m.revenue);
  const cut = money.lastIndexOf(".");
  const [whole, cents] = cut > 0 ? [money.slice(0, cut), money.slice(cut)] : [money, ""];
  const pct = (a: number, b: number) => (b ? `${(a / b) * 100 < 10 ? ((a / b) * 100).toFixed(1) : Math.round((a / b) * 100)}%` : "—");
  const accent = dark ? "#818cf8" : "#4f46e5";

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-3 p-4 text-[var(--ov-text)] sm:space-y-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[13px] font-medium text-[var(--ov-muted)]">
            {new Date(now).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <h1 className="mt-0.5 text-2xl font-bold tracking-tight sm:text-[28px]">
            {greeting}
            {firstName ? `, ${firstName}` : ""}
          </h1>
        </div>
        <div role="tablist" aria-label="Period" className="grid grid-cols-4 gap-1.5 sm:flex sm:gap-2">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={period === p.id}
              onClick={() => setPeriod(p.id)}
              className={cn(
                "whitespace-nowrap rounded-full border px-1 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-[13px]",
                period === p.id
                  ? "border-transparent bg-[var(--ov-btn)] text-white shadow-sm"
                  : "border-[var(--ov-border)] bg-[var(--ov-card)] text-[var(--ov-muted)] hover:text-[var(--ov-text)]",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Things to do */}
      {(m.dueToday > 0 || (leadCounts && (leadCounts.newLeads > 0 || leadCounts.followUpsDue > 0))) && (
        <div className="flex flex-wrap gap-2">
          {[
            m.dueToday > 0 && { href: "/admin/orders?status=active", icon: Clock, n: m.dueToday, text: `order${m.dueToday === 1 ? "" : "s"} due within 24h`, c: "#f59e0b" },
            leadCounts && leadCounts.followUpsDue > 0 && { href: "/admin/leads", icon: BellRing, n: leadCounts.followUpsDue, text: `lead follow-up${leadCounts.followUpsDue === 1 ? "" : "s"} due`, c: "#f97316" },
            leadCounts && leadCounts.newLeads > 0 && { href: "/admin/leads", icon: Contact, n: leadCounts.newLeads, text: `new lead${leadCounts.newLeads === 1 ? "" : "s"} to contact`, c: "#6366f1" },
          ]
            .filter(Boolean)
            .map((a) => {
              const x = a as { href: string; icon: typeof Clock; n: number; text: string; c: string };
              return (
                <Link
                  key={x.text}
                  href={x.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--ov-border)] bg-[var(--ov-card)] py-1 pl-1 pr-3 text-[13px] text-[var(--ov-text-2)] hover:text-[var(--ov-text)]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ background: x.c }}>
                    <x.icon size={13} />
                  </span>
                  <strong className="font-semibold text-[var(--ov-text)]">{x.n}</strong> {x.text}
                  <ChevronRight size={14} className="text-[var(--ov-faint)]" />
                </Link>
              );
            })}
        </div>
      )}

      {/* Bento: revenue (70%) + completed (30%), then four order tiles */}
      <div className="ew-stagger grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="col-span-2 flex gap-3 lg:row-span-2">
          <section
            className="relative flex min-h-[176px] min-w-0 flex-[7] flex-col overflow-hidden rounded-[16px] p-4 text-white"
            style={{ background: "linear-gradient(145deg, var(--ov-hero-from), var(--ov-hero-to))" }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#8b5cf6]/30 blur-3xl" />
            <div className="relative flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 truncate text-xs text-white/70">
                <Wallet size={13} aria-hidden /> Revenue {periodLabel}
              </p>
              <Delta now={m.revenue} prev={m.revenuePrev} label={m.compare} onDark />
            </div>
            <p className="relative mt-2 text-[28px] font-bold leading-none tracking-tight tabular-nums sm:text-[34px]">
              {whole}
              <span className="text-white/40">{cents}</span>
            </p>
            <p className="relative mt-1.5 truncate text-[11px] text-white/60 sm:text-xs">
              {m.revenuePrev ? `${formatMoney(m.revenuePrev)} previous period · ` : ""}Avg. order {formatMoney(m.avg)}
            </p>
            <div className="relative -mx-4 -mb-4 mt-auto pt-2">
              <Sparkline values={m.series.revenue.map((d) => d.value)} color="#a5b4fc" fill={0.35} className="block h-14 w-full sm:h-20" />
            </div>
          </section>

          {/* Completed: tall card beside revenue */}
          <Link
            href="/admin/orders?status=completed"
            className="flex min-w-0 flex-[3] flex-col rounded-[16px] border border-[var(--ov-border)] p-3.5 transition-transform hover:-translate-y-0.5"
            style={{ background: "linear-gradient(var(--ov-green-bg), var(--ov-green-bg)), var(--ov-card)" }}
          >
            <p className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "var(--ov-green-fg)" }}>
              <CheckCircle2 size={13} aria-hidden className="shrink-0" />
              <span className="truncate">Completed</span>
            </p>
            <p className="mt-2 text-[26px] font-bold leading-none tracking-tight tabular-nums sm:text-[30px]">{m.completed}</p>
            <p className="mt-1.5 text-[11px] text-[var(--ov-muted)]">{periodLabel[0].toUpperCase() + periodLabel.slice(1)}</p>
            <div className="mt-1.5">
              <Delta now={m.completed} prev={m.completedPrev} label={m.compare} />
            </div>
            <div className="mt-auto pt-3">
              <div className="flex items-end justify-between text-[11px] text-[var(--ov-muted)]">
                <span>of orders</span>
                <span className="font-semibold text-[var(--ov-text)] tabular-nums">{pct(m.completed, m.orders)}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--ov-track)]">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{ width: `${m.orders ? Math.min(100, (m.completed / m.orders) * 100) : 0}%` }}
                />
              </div>
            </div>
          </Link>
        </div>

        <Tile
          tint="indigo"
          icon={ListOrdered}
          label="All orders"
          value={m.orders.toLocaleString("en-GB")}
          delta={<Delta now={m.orders} prev={m.ordersPrev} label={m.compare} />}
          sub={periodLabel[0].toUpperCase() + periodLabel.slice(1)}
          href="/admin/orders"
        />
        <Tile
          tint="cyan"
          icon={Clock}
          label="Active now"
          value={m.active}
          sub={m.dueToday ? `${m.dueToday} due within 24h` : "None due in 24h"}
          href="/admin/orders?status=active"
        />
        <Tile
          tint="violet"
          icon={Hourglass}
          label="Pending"
          value={m.pendingNow}
          sub={m.pendingNow ? "Waiting to start" : "Nothing waiting"}
          href="/admin/orders?status=pending"
        />
        <Tile
          tint="rose"
          icon={XCircle}
          label="Cancelled"
          value={m.cancelled}
          sub={m.orders ? `${pct(m.cancelled, m.orders)} of orders` : periodLabel[0].toUpperCase() + periodLabel.slice(1)}
          href="/admin/orders?status=cancelled"
        />
      </div>

      {/* Chart + website */}
      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
        <Card
          title={`${METRICS.find((x) => x.id === metric)!.label} ${period === "year" || period === "all" ? "per month" : "per day"}`}
          sub={`${metric === "revenue" ? formatMoney(chartTotal) : chartFormat(chartTotal)} ${periodLabel}`}
          action={
            <div className="flex shrink-0 rounded-full border border-[var(--ov-border)] bg-[var(--ov-card-2)] p-0.5 text-xs font-semibold">
              {METRICS.map((k) => (
                <button
                  key={k.id}
                  onClick={() => setMetric(k.id)}
                  className={cn(
                    "rounded-full px-2.5 py-1 transition-colors sm:px-3",
                    metric === k.id ? "bg-[var(--ov-btn)] text-white" : "text-[var(--ov-muted)] hover:text-[var(--ov-text)]",
                  )}
                >
                  {k.label}
                </button>
              ))}
            </div>
          }
        >
          <div className="px-2 pb-2 sm:px-3">
            {metric === "visits" && !hasVisits ? (
              <p className="flex h-[200px] items-center justify-center px-6 text-center text-sm text-[var(--ov-muted)]">
                Website visits appear here once Cloudflare Web Analytics is connected.
              </p>
            ) : (
              <BarChart
                data={m.chart}
                format={chartFormat}
                axisFormat={metric === "revenue" ? undefined : (v) => v.toLocaleString("en-GB")}
                ariaLabel={`${METRICS.find((x) => x.id === metric)!.label} ${periodLabel}`}
                color={accent}
                dark={dark}
                height={236}
              />
            )}
          </div>
        </Card>

        <Card
          title="Website"
          sub={`Visitors and sign-ups ${periodLabel}`}
          action={
            !hasVisits && traffic?.visitsError === "not_configured" ? (
              <span className="rounded-full bg-[var(--ov-card-2)] px-2.5 py-1 text-[11px] font-medium text-[var(--ov-muted)]">Visits not connected</span>
            ) : undefined
          }
        >
          <div className="px-4 pb-4 sm:px-5">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Visits", value: hasVisits ? m.visits : null, prev: m.visitsPrev, tint: "violet" as Tint, icon: Globe },
                { label: "Page views", value: hasVisits ? m.views : null, prev: null, tint: "indigo" as Tint, icon: Eye },
                { label: "New accounts", value: traffic ? m.signups : null, prev: m.signupsPrev, tint: "green" as Tint, icon: UserPlus },
              ].map((f) => (
                <div key={f.label} className="min-w-0 rounded-xl p-3" style={{ background: `var(--ov-${f.tint}-bg)` }}>
                  <p className="flex items-center gap-1.5 truncate text-[11px] font-medium sm:text-xs" style={{ color: `var(--ov-${f.tint}-fg)` }}>
                    <f.icon size={12} aria-hidden className="shrink-0" /> {f.label}
                  </p>
                  <p className="mt-1 text-lg font-bold tabular-nums sm:text-[22px]">{f.value === null ? "—" : f.value.toLocaleString("en-GB")}</p>
                  {f.value !== null && f.prev ? (
                    <div className="mt-1">
                      <Delta now={f.value} prev={f.prev} label={m.compare} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-xl border border-[var(--ov-border)] bg-[var(--ov-card-2)] p-3 sm:grid-cols-4">
              {[
                { k: "Pages per visit", v: hasVisits && m.visits ? (m.views / m.visits).toFixed(1) : "—" },
                { k: "Sign-up rate", v: hasVisits ? pct(m.signups, m.visits) : "—" },
                { k: "Verified email", v: pct(m.signupsVerified, m.signups) },
                { k: "Accounts that ordered", v: pct(m.signupsOrdered, m.signups) },
              ].map((x) => (
                <div key={x.k} className="min-w-0">
                  <dt className="truncate text-[11px] text-[var(--ov-muted)]">{x.k}</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">{x.v}</dd>
                </div>
              ))}
            </dl>
            {hasVisits && m.series.visits.some((d) => d.value > 0) && (
              <div className="mt-3">
                <p className="text-[11px] text-[var(--ov-muted)]">Visits {period === "year" || period === "all" ? "per month" : "per day"}</p>
                <Sparkline values={m.series.visits.map((d) => d.value)} color={accent} fill={0.18} className="mt-1 block h-12 w-full" />
              </div>
            )}
            <p className="mt-2 text-[11px] text-[var(--ov-faint)]">{traffic?.total ?? 0} student accounts in total</p>
          </div>
        </Card>
      </div>

      {/* Recent orders + deadlines */}
      <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-3">
        <Card
          className="overflow-hidden xl:col-span-2"
          title="Recent orders"
          sub={periodLabel[0].toUpperCase() + periodLabel.slice(1)}
          action={
            <Link href="/admin/orders" className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[var(--ov-accent)] hover:underline">
              View all <ChevronRight size={14} />
            </Link>
          }
        >
          {/* Orders by status, compact */}
          <div className="px-4 pb-2 sm:px-5">
            <div className="flex h-2 gap-[3px] overflow-hidden rounded-full bg-[var(--ov-track)]">
              {m.byStatus
                .filter((x) => x.count > 0)
                .map((x) => (
                  <span key={x.status} className={STATUS_COLOR[x.status]} style={{ width: `${(x.count / (statusTotal || 1)) * 100}%` }} />
                ))}
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {m.byStatus.map((x) => (
                <li key={x.status}>
                  <Link
                    href={`/admin/orders?status=${x.status === "in-progress" ? "active" : x.status}`}
                    className="flex items-center gap-1.5 text-xs text-[var(--ov-muted)] hover:text-[var(--ov-text)]"
                  >
                    <span className={cn("h-2 w-2 rounded-[3px]", STATUS_COLOR[x.status])} />
                    {STATUS_META[x.status].label}
                    <span className="font-semibold text-[var(--ov-text)] tabular-nums">{x.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {m.recent.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-[var(--ov-muted)]">No orders in this period.</p>
          ) : (
            <div className="overflow-x-auto border-t border-[var(--ov-border)]">
              <table className="w-full min-w-[560px] text-[13px]">
                <thead>
                  <tr className="text-left text-[11px] uppercase tracking-wide text-[var(--ov-faint)]">
                    <th className="px-4 py-2 font-semibold sm:px-5">Order</th>
                    <th className="px-3 py-2 font-semibold">Customer</th>
                    <th className="px-3 py-2 font-semibold">Placed</th>
                    <th className="px-3 py-2 font-semibold">Status</th>
                    <th className="px-4 py-2 text-right font-semibold sm:px-5">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {m.recent.map((o) => (
                    <tr key={o._id} className="border-t border-[var(--ov-border)] transition-colors hover:bg-[var(--ov-card-2)]">
                      <td className="max-w-[16rem] px-4 py-2 sm:px-5">
                        <Link href={`/admin/orders/${o._id}`} className="block truncate font-semibold hover:text-[var(--ov-accent)]">
                          {o.paperType || o.service || "Order"}
                        </Link>
                        <p className="text-[11px] text-[var(--ov-muted)]">{orderNo(o._id)}</p>
                      </td>
                      <td className="max-w-[10rem] truncate px-3 py-2 text-[var(--ov-text-2)]">{o.fullName}</td>
                      <td className="whitespace-nowrap px-3 py-2 text-[var(--ov-muted)]">
                        {new Date(o.createdAt ?? 0).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                      </td>
                      <td className="px-3 py-2">
                        <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                      </td>
                      <td className="whitespace-nowrap px-4 py-2 text-right font-semibold tabular-nums sm:px-5">
                        {formatMoney(o.budget || 0, o.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <section
          className="min-w-0 overflow-hidden rounded-[16px] p-4 text-white sm:p-5"
          style={{ background: "linear-gradient(160deg, var(--ov-hero-from), var(--ov-hero-to))" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Next deadlines</h2>
              <p className="mt-0.5 text-xs text-white/55">Pending and active orders</p>
            </div>
            <Link href="/admin/orders?status=active" className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#c7d2fe] hover:underline">
              All <ChevronRight size={14} />
            </Link>
          </div>
          {m.queue.length === 0 ? (
            <p className="py-10 text-center text-sm text-white/60">No active orders.</p>
          ) : (
            <ul className="mt-3 divide-y divide-white/10">
              {m.queue.map((o) => {
                const ms = new Date(o.deadline).getTime() - now;
                const tone = ms < 0 ? "text-rose-300" : ms < 24 * 3_600_000 ? "text-amber-300" : "text-white/60";
                return (
                  <li key={o._id}>
                    <Link href={`/admin/orders/${o._id}`} className="flex items-center justify-between gap-3 py-2.5 hover:opacity-90">
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-semibold">{o.paperType || o.service || "Order"}</span>
                        <span className="block truncate text-xs text-white/45">
                          {orderNo(o._id)} · {o.fullName}
                        </span>
                      </span>
                      <span className={cn("shrink-0 text-xs font-bold tabular-nums", tone)}>{dueLabel(o.deadline, now)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

/** "in 5h", "in 2d 4h", "2h late". */
function dueLabel(deadline: string, now: number) {
  const ms = new Date(deadline).getTime() - now;
  const abs = Math.abs(ms);
  const d = Math.floor(abs / 86_400_000);
  const h = Math.floor((abs % 86_400_000) / 3_600_000);
  const m = Math.max(1, Math.floor((abs % 3_600_000) / 60_000));
  const span = d ? `${d}d${h ? ` ${h}h` : ""}` : h ? `${h}h` : `${m}m`;
  return ms < 0 ? `${span} late` : `in ${span}`;
}
