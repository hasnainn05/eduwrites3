"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlarmClock,
  ArrowRight,
  CircleAlert,
  Loader2,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import { Badge, Panel, StatCard } from "@/components/admin/ui";
import { DueChip, useNow } from "@/components/admin/orderBits";
import { cn, getAvatar } from "@/lib/utils";
import { formatMoney } from "@/lib/orderPricing";
import {
  STATUS_META,
  isActive,
  loadAdminOrders,
  orderNo,
  type AdminOrder,
  type OrderStatus,
} from "@/lib/adminOrders";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const now = useNow();

  useEffect(() => {
    loadAdminOrders().then(({ data }) => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  const m = useMemo(() => {
    const active = orders.filter(isActive);
    const paid = orders.filter((o) => o.status === "in-progress" || o.status === "completed");
    const monthStart = new Date(now);
    monthStart.setDate(1);
    monthStart.setHours(0, 0, 0, 0);
    const revenueMonth = paid
      .filter((o) => new Date(o.createdAt ?? 0) >= monthStart)
      .reduce((s, o) => s + (o.budget || 0), 0);
    const revenueAll = paid.reduce((s, o) => s + (o.budget || 0), 0);
    const dueSoon = active.filter((o) => {
      const ms = new Date(o.deadline).getTime() - now;
      return ms >= 0 && ms < 24 * 3_600_000;
    });
    const overdue = active.filter((o) => new Date(o.deadline).getTime() < now);
    const byStatus = (Object.keys(STATUS_META) as OrderStatus[]).map((s) => ({
      status: s,
      count: orders.filter((o) => o.status === s).length,
    }));
    const customers = new Map<string, { name: string; email: string; orders: number; spent: number; last: string }>();
    for (const o of orders) {
      const key = (o.email || o.fullName || o._id).toLowerCase();
      const c = customers.get(key) ?? { name: o.fullName || "—", email: o.email || "", orders: 0, spent: 0, last: o.createdAt ?? "" };
      c.orders += 1;
      if (o.status === "in-progress" || o.status === "completed") c.spent += o.budget || 0;
      if ((o.createdAt ?? "") > c.last) c.last = o.createdAt ?? "";
      customers.set(key, c);
    }
    return {
      active,
      revenueMonth,
      revenueAll,
      dueSoon,
      overdue,
      byStatus,
      customers: [...customers.values()].sort((a, b) => b.last.localeCompare(a.last)).slice(0, 5),
      queue: [...active].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()).slice(0, 6),
      recent: [...orders]
        .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
        .slice(0, 6),
    };
  }, [orders, now]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const total = orders.length || 1;
  const barColor: Record<OrderStatus, string> = {
    pending: "bg-amber-400",
    "in-progress": "bg-[#3d5afe]",
    completed: "bg-emerald-500",
    cancelled: "bg-red-400",
  };

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {new Date(now).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} ·
            what needs your attention today.
          </p>
        </div>
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 self-start rounded-md bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8] sm:self-auto"
        >
          All orders <ArrowRight size={15} />
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          label="Revenue this month"
          value={formatMoney(m.revenueMonth)}
          hint={`${formatMoney(m.revenueAll)} all time`}
          icon={Wallet}
          accent="green"
        />
        <StatCard label="Active orders" value={m.active.length} hint="Pending + in progress" icon={ShoppingBag} accent="blue" />
        <StatCard label="Due in 24 hours" value={m.dueSoon.length} hint="Deliver these first" icon={AlarmClock} accent="amber" />
        <StatCard label="Overdue" value={m.overdue.length} hint={m.overdue.length ? "Past the deadline" : "All on schedule"} icon={CircleAlert} accent="red" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Deadline queue */}
        <Panel className="xl:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div>
              <h2 className="font-serif text-lg font-medium text-ink">Deadline queue</h2>
              <p className="text-xs text-muted-foreground">Active orders, nearest deadline first</p>
            </div>
            <Link href="/admin/orders?status=active" className="text-sm font-semibold text-[#3d5afe] hover:underline">
              View all
            </Link>
          </div>
          {m.queue.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">No active orders right now.</p>
          ) : (
            <ul className="divide-y divide-border">
              {m.queue.map((o) => (
                <li key={o._id}>
                  <Link
                    href={`/admin/orders/${o._id}`}
                    className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-secondary/60"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">
                        {o.paperType || o.service}{" "}
                        <span className="font-normal text-muted-foreground">{orderNo(o._id)}</span>
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {o.fullName} · {o.assignedWriter || "No writer assigned"}
                      </p>
                    </div>
                    <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                    <DueChip deadline={o.deadline} now={now} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Status breakdown */}
        <Panel className="p-5">
          <h2 className="font-serif text-lg font-medium text-ink">Orders by status</h2>
          <p className="text-xs text-muted-foreground">{orders.length} orders in total</p>
          <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-secondary">
            {m.byStatus.map((s) => (
              <span key={s.status} className={barColor[s.status]} style={{ width: `${(s.count / total) * 100}%` }} />
            ))}
          </div>
          <ul className="mt-5 space-y-3">
            {m.byStatus.map((s) => (
              <li key={s.status}>
                <Link
                  href={`/admin/orders?status=${s.status}`}
                  className="flex items-center justify-between gap-3 rounded-md px-1 py-0.5 text-sm hover:bg-secondary/60"
                >
                  <span className="flex items-center gap-2.5 text-ink">
                    <span className={cn("h-2.5 w-2.5 rounded-full", barColor[s.status])} />
                    {STATUS_META[s.status].label}
                  </span>
                  <span className="font-semibold text-ink tabular-nums">{s.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Recent orders */}
        <Panel className="overflow-hidden xl:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-serif text-lg font-medium text-ink">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-[#3d5afe] hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-2.5 font-semibold">Order</th>
                  <th className="px-3 py-2.5 font-semibold">Customer</th>
                  <th className="px-3 py-2.5 font-semibold">Status</th>
                  <th className="px-5 py-2.5 text-right font-semibold">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {m.recent.map((o) => (
                  <tr key={o._id} className="hover:bg-secondary/60">
                    <td className="px-5 py-3">
                      <Link href={`/admin/orders/${o._id}`} className="font-semibold text-ink hover:text-[#3d5afe]">
                        {o.paperType || o.service}
                      </Link>
                      <p className="text-xs text-muted-foreground">{orderNo(o._id)}</p>
                    </td>
                    <td className="px-3 py-3 text-ink">{o.fullName}</td>
                    <td className="px-3 py-3">
                      <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-ink tabular-nums">
                      {formatMoney(o.budget || 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* Recent customers */}
        <Panel>
          <div className="flex items-center gap-2 border-b border-border px-5 py-4">
            <Users size={17} className="text-muted-foreground" />
            <h2 className="font-serif text-lg font-medium text-ink">Recent customers</h2>
          </div>
          <ul className="divide-y divide-border">
            {m.customers.map((c) => (
              <li key={c.email || c.name} className="flex items-center gap-3 px-5 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2bc0ff] to-[#3d5afe] text-xs font-semibold text-white">
                  {getAvatar(c.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{c.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {c.orders} {c.orders === 1 ? "order" : "orders"} · {formatMoney(c.spent)} spent
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
