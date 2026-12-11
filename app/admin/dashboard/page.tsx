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
  Globe,
  Percent,
  UserPlus,
  Clock,
  Contact,
  Loader2,
  ShoppingBag,
  Wallet,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/admin/ui";
import { DueChip, useNow } from "@/components/admin/orderBits";
import type { BarDatum } from "@/components/admin/BarChart";
import AreaChart, { Sparkline } from "@/components/admin/AreaChart";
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

function Delta({ now, prev, label }: { now: number; prev: number | null; label?: string }) {
  if (prev === null || prev === 0) return null; // nothing to compare against
  const pct = ((now - prev) / prev) * 100;
  const up = pct >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      title={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
        up ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700",
      )}
    >
      <Icon size={12} aria-hidden />
      {Math.abs(pct) >= 1000 ? "999+" : Math.abs(pct).toFixed(0)}%
    </span>
  );
}

/** Headline number with its change and a trend line for the period. */
function StatTile({
  label,
  value,
  icon: Icon,
  delta,
  foot,
  trend,
  href,
}: {
  label: string;
  value: React.ReactNode;
  icon: typeof Wallet;
  delta?: React.ReactNode;
  foot?: React.ReactNode;
  trend?: number[];
  href?: string;
}) {
  const inner = (
    <>
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#eef0ff] text-[#3d5afe]">
          <Icon size={15} aria-hidden />
        </span>
        <p className="truncate text-[13px] font-medium text-slate-500">{label}</p>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3 sm:mt-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[22px] font-semibold leading-none tracking-tight text-slate-900 tabular-nums sm:text-[28px]">
              {value}
            </p>
            {delta}
          </div>
        </div>
        {trend && trend.some((v) => v > 0) && <Sparkline values={trend} className="hidden h-9 w-24 shrink-0 sm:block" />}
      </div>
      {foot && <p className="mt-2.5 text-xs leading-snug text-slate-500">{foot}</p>}
    </>
  );
  const cls = "block min-w-0 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5";
  return href ? (
    <Link href={href} className={cn(cls, "transition-colors hover:border-slate-300")}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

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
    <section className={cn("min-w-0 rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3 px-5 pb-3 pt-4">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold text-slate-900">{title}</h2>
          {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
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
      recent: [...cur].sort((a, b) => created(b) - created(a)).slice(0, 8),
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
  const trend = (k: keyof typeof m.series) => m.series[k].map((d) => d.value);

  // Funnel: visits → new accounts → accounts that ordered.
  const funnel = [
    { label: "Website visits", value: hasVisits ? m.visits : null, icon: Globe },
    { label: "New accounts", value: m.signups, icon: UserPlus },
    { label: "Placed an order", value: m.signupsOrdered, icon: ShoppingBag },
  ];
  const funnelTop = Math.max(1, ...funnel.map((f) => f.value ?? 0));

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[13px] font-medium text-slate-500">
            {new Date(now).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">
            {greeting}
            {firstName ? `, ${firstName}` : ""}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Here&apos;s how EduWrites is doing {periodLabel}.</p>
        </div>
        <div
          role="tablist"
          aria-label="Period"
          className="grid w-full grid-cols-4 rounded-lg border border-slate-200 bg-white p-1 shadow-[0_1px_2px_rgba(16,24,40,0.04)] lg:flex lg:w-auto"
        >
          {PERIODS.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={period === p.id}
              onClick={() => setPeriod(p.id)}
              className={cn(
                "whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-[13px]",
                period === p.id ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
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
          {m.dueToday > 0 && (
            <Link
              href="/admin/orders?status=active"
              className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 py-1.5 pl-2 pr-3 text-[13px] text-amber-900 hover:bg-amber-100"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-white">
                <Clock size={12} />
              </span>
              <strong className="font-semibold">{m.dueToday}</strong> order{m.dueToday === 1 ? "" : "s"} due within 24h
              <ChevronRight size={14} className="text-amber-700" />
            </Link>
          )}
          {leadCounts && leadCounts.followUpsDue > 0 && (
            <Link
              href="/admin/leads"
              className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 py-1.5 pl-2 pr-3 text-[13px] text-orange-900 hover:bg-orange-100"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
                <BellRing size={12} />
              </span>
              <strong className="font-semibold">{leadCounts.followUpsDue}</strong> lead follow-up{leadCounts.followUpsDue === 1 ? "" : "s"} due
              <ChevronRight size={14} className="text-orange-700" />
            </Link>
          )}
          {leadCounts && leadCounts.newLeads > 0 && (
            <Link
              href="/admin/leads"
              className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 py-1.5 pl-2 pr-3 text-[13px] text-sky-900 hover:bg-sky-100"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500 text-white">
                <Contact size={12} />
              </span>
              <strong className="font-semibold">{leadCounts.newLeads}</strong> new lead{leadCounts.newLeads === 1 ? "" : "s"} to contact
              <ChevronRight size={14} className="text-sky-700" />
            </Link>
          )}
        </div>
      )}

      {/* Headline numbers */}
      <div className="ew-stagger grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile
          label="Revenue"
          icon={Wallet}
          value={formatMoney(m.revenue)}
          delta={<Delta now={m.revenue} prev={m.revenuePrev} label={m.compare} />}
          foot={m.revenuePrev ? `${formatMoney(m.revenuePrev)} in the previous period` : "Paid orders"}
          trend={trend("revenue")}
        />
        <StatTile
          label="Orders"
          icon={ShoppingBag}
          value={m.orders.toLocaleString("en-GB")}
          delta={<Delta now={m.orders} prev={m.ordersPrev} label={m.compare} />}
          foot={`${m.completed} completed · ${m.cancelled} cancelled`}
          trend={trend("orders")}
          href="/admin/orders"
        />
        <StatTile
          label="Website visits"
          icon={Globe}
          value={hasVisits ? m.visits.toLocaleString("en-GB") : "—"}
          delta={hasVisits ? <Delta now={m.visits} prev={m.visitsPrev} label={m.compare} /> : undefined}
          foot={
            hasVisits
              ? `${m.views.toLocaleString("en-GB")} page views${m.visits ? ` · ${(m.views / m.visits).toFixed(1)} per visit` : ""}`
              : traffic?.visitsError === "not_configured"
                ? "Not connected yet"
                : traffic
                  ? "Couldn't load from Cloudflare"
                  : "Loading…"
          }
          trend={hasVisits ? trend("visits") : undefined}
        />
        <StatTile
          label="New accounts"
          icon={UserPlus}
          value={traffic ? m.signups.toLocaleString("en-GB") : "—"}
          delta={<Delta now={m.signups} prev={m.signupsPrev} label={m.compare} />}
          foot={`${m.signupsVerified} verified · ${traffic?.total ?? 0} accounts in total`}
          trend={trend("signups")}
        />
      </div>

      {/* Operations strip */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200/80 bg-slate-200/80 shadow-[0_1px_2px_rgba(16,24,40,0.04)] lg:grid-cols-4">
        {[
          { label: "Active now", value: m.active, sub: `${m.dueToday} due within 24h`, href: "/admin/orders?status=active", icon: Clock, warn: m.dueToday > 0 },
          { label: "Completed", value: m.completed, sub: periodLabel, href: "/admin/orders?status=completed", icon: CheckCircle2 },
          {
            label: "Cancelled",
            value: m.cancelled,
            sub: m.orders ? `${Math.round((m.cancelled / m.orders) * 100)}% of orders` : periodLabel,
            href: "/admin/orders?status=cancelled",
            icon: XCircle,
          },
          { label: "Avg. order value", value: formatMoney(m.avg), sub: "Paid orders", icon: Wallet },
        ].map((x) => {
          const body = (
            <>
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <x.icon size={13} aria-hidden /> {x.label}
              </p>
              <p className="mt-1.5 text-lg font-semibold tracking-tight text-slate-900 tabular-nums sm:text-xl">{x.value}</p>
              <p className={cn("mt-0.5 truncate text-xs", x.warn ? "font-medium text-amber-600" : "text-slate-500")}>{x.sub}</p>
            </>
          );
          return x.href ? (
            <Link key={x.label} href={x.href} className="min-w-0 bg-white px-4 py-3.5 transition-colors hover:bg-slate-50 sm:px-5">
              {body}
            </Link>
          ) : (
            <div key={x.label} className="min-w-0 bg-white px-4 py-3.5 sm:px-5">
              {body}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Trend chart */}
        <Card
          className="xl:col-span-2"
          title={METRICS.find((x) => x.id === metric)!.label}
          sub={`${metric === "revenue" ? formatMoney(chartTotal) : chartFormat(chartTotal)} ${periodLabel} · ${period === "year" || period === "all" ? "per month" : "per day"}`}
          action={
            <div className="flex shrink-0 rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
              {METRICS.map((k) => (
                <button
                  key={k.id}
                  onClick={() => setMetric(k.id)}
                  className={cn(
                    "rounded-md px-2 py-1.5 transition-colors sm:px-3",
                    metric === k.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900",
                  )}
                >
                  {k.label}
                </button>
              ))}
            </div>
          }
        >
          <div className="px-2 pb-3 sm:px-3">
            {metric === "visits" && !hasVisits ? (
              <p className="flex h-[280px] items-center justify-center px-6 text-center text-sm text-slate-500">
                Website visits appear here once Cloudflare Web Analytics is connected.
              </p>
            ) : (
              <AreaChart
                data={m.chart}
                format={chartFormat}
                axisFormat={metric === "revenue" ? undefined : (v) => v.toLocaleString("en-GB")}
                ariaLabel={`${METRICS.find((x) => x.id === metric)!.label} ${periodLabel}`}
              />
            )}
          </div>
        </Card>

        {/* Funnel */}
        <Card title="From visit to order" sub={`New visitors who signed up and ordered, ${periodLabel}`}>
          <div className="space-y-4 px-5 pb-5 pt-1">
            {funnel.map((f, i) => {
              const prevVal = i > 0 ? funnel[i - 1].value : null;
              const rate = f.value !== null && prevVal ? (f.value / prevVal) * 100 : null;
              return (
                <div key={f.label}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-slate-700">
                      <f.icon size={14} className="text-slate-400" aria-hidden /> {f.label}
                    </span>
                    <span className="flex items-baseline gap-2 tabular-nums">
                      {rate !== null && <span className="text-xs text-slate-500">{rate < 10 ? rate.toFixed(1) : Math.round(rate)}%</span>}
                      <span className="font-semibold text-slate-900">{f.value === null ? "—" : f.value.toLocaleString("en-GB")}</span>
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#3d5afe] transition-[width] duration-500"
                      style={{ width: `${f.value ? Math.max(2, (f.value / funnelTop) * 100) : 0}%`, opacity: 1 - i * 0.22 }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              <div>
                <p className="text-xs text-slate-500">Sign-up rate</p>
                <p className="mt-0.5 text-lg font-semibold text-slate-900 tabular-nums">
                  {hasVisits && m.visits ? `${((m.signups / m.visits) * 100).toFixed(1)}%` : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Accounts that ordered</p>
                <p className="mt-0.5 text-lg font-semibold text-slate-900 tabular-nums">
                  {m.signups ? `${Math.round((m.signupsOrdered / m.signups) * 100)}%` : "—"}
                </p>
              </div>
            </div>
            {!hasVisits && traffic?.visitsError === "not_configured" && (
              <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
                Add the <code className="font-mono">CF_ANALYTICS_TOKEN</code> secret in Cloudflare to see visits.
              </p>
            )}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent orders */}
        <Card
          className="overflow-hidden xl:col-span-2"
          title="Recent orders"
          sub={periodLabel[0].toUpperCase() + periodLabel.slice(1)}
          action={
            <Link href="/admin/orders" className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#3d5afe] hover:underline">
              View all <ChevronRight size={14} />
            </Link>
          }
        >
          {m.recent.length === 0 ? (
            <p className="border-t border-slate-100 px-5 py-12 text-center text-sm text-slate-500">No orders in this period.</p>
          ) : (
            <ul className="divide-y divide-slate-100 border-t border-slate-100">
              {m.recent.map((o) => (
                <li key={o._id}>
                  <Link href={`/admin/orders/${o._id}`} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-slate-50">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[13px] font-semibold text-slate-600">
                      {(o.fullName || "?").trim()[0]?.toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900">{o.paperType || o.service || "Order"}</span>
                      <span className="block truncate text-xs text-slate-500">
                        {o.fullName} · {orderNo(o._id)} · {new Date(o.createdAt ?? 0).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                      </span>
                    </span>
                    <span className="hidden sm:block">
                      <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                    </span>
                    <span className="w-20 text-right text-sm font-semibold text-slate-900 tabular-nums">
                      {formatMoney(o.budget || 0, o.currency)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="grid min-w-0 gap-6">
          {/* Status breakdown */}
          <Card title="Orders by status" sub={`${statusTotal} order${statusTotal === 1 ? "" : "s"} ${periodLabel}`}>
            <div className="px-5 pb-4">
              <div className="flex h-2.5 gap-[2px] overflow-hidden rounded-full bg-slate-100">
                {m.byStatus
                  .filter((s) => s.count > 0)
                  .map((s) => (
                    <span key={s.status} className={STATUS_COLOR[s.status]} style={{ width: `${(s.count / (statusTotal || 1)) * 100}%` }} />
                  ))}
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-x-4">
                {m.byStatus.map((s) => (
                  <li key={s.status}>
                    <Link
                      href={`/admin/orders?status=${s.status === "in-progress" ? "active" : s.status}`}
                      className="flex items-center justify-between gap-2 rounded-md py-1.5 text-[13px] hover:text-[#3d5afe]"
                    >
                      <span className="flex min-w-0 items-center gap-2 text-slate-600">
                        <span className={cn("h-2 w-2 shrink-0 rounded-full", STATUS_COLOR[s.status])} />
                        <span className="truncate">{STATUS_META[s.status].label}</span>
                      </span>
                      <span className="font-semibold text-slate-900 tabular-nums">{s.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          {/* Deadline queue */}
          <Card
            title="Next deadlines"
            sub="Pending and active orders"
            action={
              <Link href="/admin/orders?status=active" className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#3d5afe] hover:underline">
                All <ChevronRight size={14} />
              </Link>
            }
          >
            {m.queue.length === 0 ? (
              <p className="border-t border-slate-100 px-5 py-8 text-center text-sm text-slate-500">No active orders.</p>
            ) : (
              <ul className="divide-y divide-slate-100 border-t border-slate-100">
                {m.queue.map((o) => (
                  <li key={o._id}>
                    <Link href={`/admin/orders/${o._id}`} className="flex items-center justify-between gap-3 px-5 py-2.5 hover:bg-slate-50">
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-semibold text-slate-900">{o.paperType || o.service || "Order"}</span>
                        <span className="block truncate text-xs text-slate-500">
                          {orderNo(o._id)} · {o.fullName}
                        </span>
                      </span>
                      <DueChip deadline={o.deadline} now={now} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
