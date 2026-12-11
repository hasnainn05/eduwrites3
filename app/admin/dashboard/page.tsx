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
  Clock,
  Contact,
  Loader2,
  ShoppingBag,
  Wallet,
  XCircle,
} from "lucide-react";
import { Badge, Panel } from "@/components/admin/ui";
import { DueChip, useNow } from "@/components/admin/orderBits";
import BarChart, { type BarDatum } from "@/components/admin/BarChart";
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
type Metric = "revenue" | "orders";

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

function Delta({ now, prev, label }: { now: number; prev: number | null; label: string }) {
  if (prev === null || !label) return null;
  if (prev === 0) return null; // nothing to compare against
  const pct = ((now - prev) / prev) * 100;
  const up = pct >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
      <span className={cn("inline-flex items-center font-semibold", up ? "text-emerald-600" : "text-red-600")}>
        <Icon size={14} aria-hidden />
        {Math.abs(pct).toFixed(0)}%
      </span>
      {label}
    </p>
  );
}

function Kpi({
  label,
  value,
  icon: Icon,
  children,
}: {
  label: string;
  value: React.ReactNode;
  icon: typeof Wallet;
  children?: React.ReactNode;
}) {
  return (
    <Panel className="ew-lift min-w-0 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className="hidden h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 sm:flex">
          <Icon size={16} aria-hidden />
        </span>
      </div>
      <p className="mt-3 break-words font-serif text-2xl font-medium leading-none text-ink tabular-nums sm:text-[2rem]">
        {value}
      </p>
      {children}
    </Panel>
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

  const m = useMemo(() => {
    const w = periodWindow(period, now, orders);
    const inRange = (o: AdminOrder, a: number, b: number) => created(o) >= a && created(o) < b;
    const cur = orders.filter((o) => inRange(o, w.start, w.end));
    const prev = period === "all" ? null : orders.filter((o) => inRange(o, w.prevStart, w.prevEnd));
    const revenue = (list: AdminOrder[]) => list.filter(isPaid).reduce((s, o) => s + paidAmount(o), 0);
    const chart: BarDatum[] = w.buckets.map((b) => {
      const list = orders.filter((o) => inRange(o, b.start, b.end));
      return { label: b.label, title: b.title, value: metric === "revenue" ? revenue(list) : list.length };
    });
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
      byStatus: (Object.keys(STATUS_META) as OrderStatus[]).filter((s) => s !== "unpaid").map((s) => ({
        status: s,
        count: cur.filter((o) => o.status === s).length,
      })),
      recent: [...cur].sort((a, b) => created(b) - created(a)).slice(0, 7),
      queue: [...open].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()).slice(0, 5),
    };
  }, [orders, period, metric, now]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const periodLabel = PERIODS.find((p) => p.id === period)!.label.toLowerCase();
  const statusTotal = m.byStatus.reduce((s, x) => s + x.count, 0) || 1;

  return (
    <div className="space-y-5 p-4 sm:p-6">
      {/* CRM: new leads and follow-ups due */}
      {leadCounts && (leadCounts.newLeads > 0 || leadCounts.followUpsDue > 0) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {leadCounts.followUpsDue > 0 && (
            <Link
              href="/admin/leads"
              className="flex items-center gap-3 rounded-xl bg-amber-50 px-4 py-3.5 ring-1 ring-inset ring-amber-200 hover:bg-amber-100"
            >
              <BellRing size={18} className="text-amber-700" />
              <span className="flex-1 text-sm text-amber-900">
                <strong>{leadCounts.followUpsDue}</strong> lead follow-up{leadCounts.followUpsDue === 1 ? "" : "s"} due today
              </span>
              <ChevronRight size={16} className="text-amber-700" />
            </Link>
          )}
          {leadCounts.newLeads > 0 && (
            <Link
              href="/admin/leads"
              className="flex items-center gap-3 rounded-xl bg-sky-50 px-4 py-3.5 ring-1 ring-inset ring-sky-200 hover:bg-sky-100"
            >
              <Contact size={18} className="text-sky-700" />
              <span className="flex-1 text-sm text-sky-900">
                <strong>{leadCounts.newLeads}</strong> new lead{leadCounts.newLeads === 1 ? "" : "s"} not contacted yet
              </span>
              <ChevronRight size={16} className="text-sky-700" />
            </Link>
          )}
        </div>
      )}

      {/* Period filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-ink">{periodLabel}</span>
        </p>
        <div
          role="tablist"
          aria-label="Period"
          className="grid w-full grid-cols-4 rounded-lg border border-border bg-white p-1 sm:flex sm:w-auto"
        >
          {PERIODS.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={period === p.id}
              onClick={() => setPeriod(p.id)}
              className={cn(
                "whitespace-nowrap rounded-md px-1.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
                period === p.id ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-900",
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="ew-stagger grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
        <Kpi label="Revenue" value={formatMoney(m.revenue)} icon={Wallet}>
          <Delta now={m.revenue} prev={m.revenuePrev} label={m.compare} />
          {period === "all" && <p className="mt-2 text-xs text-muted-foreground">Avg. order {formatMoney(m.avg)}</p>}
        </Kpi>
        <Kpi label="Total orders" value={m.orders} icon={ShoppingBag}>
          <Delta now={m.orders} prev={m.ordersPrev} label={m.compare} />
          {period === "all" && <p className="mt-2 text-xs text-muted-foreground">Since your first order</p>}
        </Kpi>
        <Kpi label="Completed orders" value={m.completed} icon={CheckCircle2}>
          <Delta now={m.completed} prev={m.completedPrev} label={m.compare} />
          {period === "all" && <p className="mt-2 text-xs text-muted-foreground">Delivered to students</p>}
        </Kpi>
        <Kpi label="Active orders" value={m.active} icon={Clock}>
          <p className="mt-2 text-xs text-muted-foreground">
            Right now ·{" "}
            <span className={cn(m.dueToday ? "font-semibold text-amber-600" : "")}>{m.dueToday} due within 24h</span>
          </p>
        </Kpi>
        <Kpi label="Cancelled orders" value={m.cancelled} icon={XCircle}>
          <p className="mt-2 text-xs text-muted-foreground">
            {m.orders ? `${Math.round((m.cancelled / m.orders) * 100)}% of orders in this period` : "In this period"}
          </p>
        </Kpi>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Chart */}
        <Panel className="min-w-0 xl:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5">
            <div>
              <h2 className="font-semibold text-ink">{metric === "revenue" ? "Revenue" : "Orders"}</h2>
              <p className="text-xs text-muted-foreground">
                {period === "year" || period === "all" ? "Per month" : "Per day"} · {periodLabel}
              </p>
            </div>
            <div className="flex rounded-lg bg-slate-100 p-0.5 text-xs font-semibold">
              {(["revenue", "orders"] as Metric[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setMetric(k)}
                  className={cn(
                    "rounded-md px-3 py-1.5 capitalize transition-colors",
                    metric === k ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900",
                  )}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <div className="px-3 pb-3 pt-2">
            <BarChart
              data={m.chart}
              format={metric === "revenue" ? formatMoney : (v) => `${v} ${v === 1 ? "order" : "orders"}`}
              ariaLabel={`${metric === "revenue" ? "Revenue" : "Orders"} ${periodLabel}`}
            />
          </div>
        </Panel>

        {/* Status breakdown */}
        <Panel className="min-w-0 p-5">
          <h2 className="font-semibold text-ink">Orders by status</h2>
          <p className="text-xs text-muted-foreground">{periodLabel}</p>
          <div className="mt-5 flex h-3 gap-[2px] overflow-hidden rounded-full">
            {m.byStatus
              .filter((s) => s.count > 0)
              .map((s) => (
                <span
                  key={s.status}
                  className={STATUS_COLOR[s.status]}
                  style={{ width: `${(s.count / statusTotal) * 100}%` }}
                />
              ))}
          </div>
          <ul className="mt-5 divide-y divide-border">
            {m.byStatus.map((s) => (
              <li key={s.status}>
                <Link
                  href={`/admin/orders?status=${s.status === "in-progress" ? "active" : s.status}`}
                  className="flex items-center justify-between gap-3 py-3 text-sm hover:text-[#3d5afe]"
                >
                  <span className="flex items-center gap-2.5 text-ink">
                    <span className={cn("h-2.5 w-2.5 rounded-full", STATUS_COLOR[s.status])} />
                    {STATUS_META[s.status].label}
                  </span>
                  <span className="flex items-center gap-3 tabular-nums">
                    <span className="text-xs text-muted-foreground">{Math.round((s.count / statusTotal) * 100)}%</span>
                    <span className="w-8 text-right font-semibold text-ink">{s.count}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Recent orders */}
        <Panel className="min-w-0 overflow-hidden xl:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 className="font-semibold text-ink">Recent orders</h2>
              <p className="text-xs text-muted-foreground">{periodLabel}</p>
            </div>
            <Link href="/admin/orders" className="text-sm font-semibold text-[#3d5afe] hover:underline">
              View all
            </Link>
          </div>
          {m.recent.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">No orders in this period.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-5 py-2.5 font-semibold">Order</th>
                    <th className="px-3 py-2.5 font-semibold">Customer</th>
                    <th className="px-3 py-2.5 font-semibold">Placed</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-5 py-2.5 text-right font-semibold">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {m.recent.map((o) => (
                    <tr key={o._id} className="hover:bg-secondary/60">
                      <td className="px-5 py-3">
                        <Link href={`/admin/orders/${o._id}`} className="font-semibold text-ink hover:text-[#3d5afe]">
                          {o.paperType || o.service || "Order"}
                        </Link>
                        <p className="text-xs text-muted-foreground">{orderNo(o._id)}</p>
                      </td>
                      <td className="px-3 py-3 text-ink">{o.fullName}</td>
                      <td className="px-3 py-3 text-muted-foreground">
                        {new Date(o.createdAt ?? 0).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </td>
                      <td className="px-3 py-3">
                        <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                      </td>
                      <td className="px-5 py-3 text-right font-semibold text-ink tabular-nums">
                        {formatMoney(o.budget || 0, o.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        {/* Deadline queue */}
        <Panel className="min-w-0">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 className="font-semibold text-ink">Next deadlines</h2>
              <p className="text-xs text-muted-foreground">Pending and active orders</p>
            </div>
            <Link href="/admin/orders?status=active" className="text-sm font-semibold text-[#3d5afe] hover:underline">
              View all
            </Link>
          </div>
          {m.queue.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">No active orders.</p>
          ) : (
            <ul className="divide-y divide-border">
              {m.queue.map((o) => (
                <li key={o._id}>
                  <Link href={`/admin/orders/${o._id}`} className="block px-5 py-3 hover:bg-secondary/60">
                    <div className="flex items-center justify-between gap-3">
                      <p className="min-w-0 truncate text-sm font-semibold text-ink">{o.paperType || o.service || "Order"}</p>
                      <DueChip deadline={o.deadline} now={now} />
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {orderNo(o._id)} · {o.fullName}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
