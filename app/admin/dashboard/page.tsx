"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  DollarSign,
  Inbox,
  Loader2,
  ShoppingBag,
  Star,
  Wrench,
} from "lucide-react";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { formatDate, getServiceType } from "@/lib/utils";
import {
  Badge,
  Panel,
  QuickAction,
  StatCard,
} from "@/components/admin/ui";

type AdminOrder = {
  _id: string;
  name: string;
  service: string;
  status: "pending" | "in-progress" | "completed" | "cancelled";
  budget?: number;
  deadline: string;
  createdAt?: string;
};

export default function AdminDashboard() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/orders/admin", { credentials: "include" });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data)) setOrders(data);
      } catch (e) {
        console.error("Failed to load orders", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const stats = useMemo(() => {
    const by = (s: string) => orders.filter((o) => o.status === s).length;
    const revenue = orders
      .filter((o) => o.status === "completed")
      .reduce((sum, o) => sum + (Number(o.budget) || 0), 0);
    return {
      total: orders.length,
      pending: by("pending"),
      inProgress: by("in-progress"),
      completed: by("completed"),
      revenue,
    };
  }, [orders]);

  const recent = [...orders]
    .sort((a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime())
    .slice(0, 6);

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          An overview of orders and activity across EduWrites.
        </p>
      </div>

      {/* Order metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total orders"
          value={loading ? "—" : stats.total}
          icon={ShoppingBag}
          accent="ink"
        />
        <StatCard
          label="Pending"
          value={loading ? "—" : stats.pending}
          hint="Awaiting review"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          label="In progress"
          value={loading ? "—" : stats.inProgress}
          icon={Loader2}
          accent="blue"
        />
        <StatCard
          label="Completed"
          value={loading ? "—" : stats.completed}
          icon={CheckCircle2}
          accent="green"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <StatCard
          label="Revenue (completed)"
          value={loading ? "—" : `$${stats.revenue.toLocaleString()}`}
          hint="Sum of completed order budgets"
          icon={DollarSign}
          accent="gold"
        />
        <StatCard label="Average rating" value="4.9 / 5" hint="From published reviews" icon={Star} accent="gold" />
        <StatCard label="Satisfaction" value="98%" hint="Across delivered orders" icon={CheckCircle2} accent="green" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Recent orders */}
        <Panel className="lg:col-span-3">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-serif text-lg font-medium text-ink">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-ink hover:underline">
              View all
            </Link>
          </div>
          {loading ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">Loading…</p>
          ) : recent.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-muted-foreground">
              No orders yet. New orders will appear here.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {recent.map((o) => (
                <li key={o._id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{o.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {getServiceType(o.service) || o.service} · due {formatDate(o.deadline)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {o.budget ? (
                      <span className="text-sm font-semibold text-ink tabular-nums">${o.budget}</span>
                    ) : null}
                    <Badge tone={o.status}>
                      {o.status === "in-progress" ? "In progress" : o.status[0].toUpperCase() + o.status.slice(1)}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Quick actions */}
        <Panel className="lg:col-span-2">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-serif text-lg font-medium text-ink">Quick actions</h2>
          </div>
          <div className="space-y-2.5 p-4">
            <QuickAction href="/admin/orders" icon={ShoppingBag} title="Manage orders" description="Review, progress and complete orders" />
            <QuickAction href="/admin/quote-requests" icon={Inbox} title="Messages" description="Reply to customer enquiries" />
            <QuickAction href="/admin/reviews" icon={Star} title="Reviews" description="Add and manage customer reviews" />
            <QuickAction href="/admin/services" icon={Wrench} title="Services" description="Edit the services you offer" />
          </div>
        </Panel>
      </div>
    </div>
  );
}
