"use client";

import { useAdminActivity } from "@/components/admin/AdminActivity";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Inbox, Loader2 } from "lucide-react";
import { Badge, EmptyState, Panel, SearchInput, adminInput } from "@/components/admin/ui";
import { DueChip, useNow } from "@/components/admin/orderBits";
import { cn } from "@/lib/utils";
import { formatMoney } from "@/lib/orderPricing";
import {
  STATUS_META,
  isActive,
  isOpen,
  loadAdminOrders,
  orderNo,
  tierLabel,
  topicOf,
  type AdminOrder,
} from "@/lib/adminOrders";

type Filter = "all" | "active" | "pending" | "revision" | "delivered" | "completed" | "cancelled";
type Sort = "deadline" | "newest" | "price";

const VIEWS: Record<Filter, { title: string; subtitle: string; empty: string }> = {
  all: { title: "All orders", subtitle: "Every order, with full details one click away.", empty: "No orders yet." },
  active: {
    title: "Active orders",
    subtitle: "Paid orders a writer is working on, nearest deadline first.",
    empty: "No active orders right now.",
  },
  pending: { title: "Pending orders", subtitle: "Orders placed but not started yet.", empty: "No pending orders." },
  revision: {
    title: "Revision requests",
    subtitle: "Students asked for changes. Upload the new version, then deliver it.",
    empty: "No revision requests right now.",
  },
  delivered: {
    title: "Delivered orders",
    subtitle: "Files sent; the student can still ask for a revision until you mark the order completed.",
    empty: "No delivered orders waiting.",
  },
  completed: {
    title: "Completed orders",
    subtitle: "Closed orders. Students can no longer ask for revisions.",
    empty: "No completed orders yet.",
  },
  cancelled: { title: "Cancelled orders", subtitle: "Orders that were cancelled.", empty: "No cancelled orders." },
};

/** The original deadline only matters until the first delivery. */
const beforeDelivery = (o: AdminOrder) => o.status === "pending" || o.status === "in-progress";

const matches = (o: AdminOrder, f: Filter) => (f === "all" ? true : f === "active" ? isActive(o) : o.status === f);

function OrdersInner() {
  const params = useSearchParams();
  const router = useRouter();
  const fromUrl = (): Filter => {
    const v = params.get("status");
    if (v === "in-progress") return "active";
    return v && v in VIEWS ? (v as Filter) : "all";
  };
  const [filter, setFilter] = useState<Filter>(fromUrl);
  // Follow the URL when the sidebar switches between order views.
  useEffect(() => {
    setFilter(fromUrl());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);
  const [query, setQuery] = useState(params.get("q") ?? "");
  // The top-bar search opens this page with ?q=.
  useEffect(() => {
    const q = params.get("q");
    if (q !== null) setQuery(q);
  }, [params]);
  const [sort, setSort] = useState<Sort>("deadline");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const now = useNow();

  // Reload whenever an order changes (live refresh).
  const activity = useAdminActivity();
  useEffect(() => {
    loadAdminOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    });
  }, [activity]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders
      .filter((o) => matches(o, filter))
      .filter((o) =>
        !q
          ? true
          : [orderNo(o._id), o.fullName, o.email, o.paperType, o.subject, topicOf(o), o.assignedWriter]
              .filter(Boolean)
              .some((v) => String(v).toLowerCase().includes(q)),
      )
      .sort((a, b) => {
        if (sort === "price") return (b.budget || 0) - (a.budget || 0);
        if (sort === "newest") return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
        // Deadline: open orders first (soonest), then the rest (most recent).
        const aa = isOpen(a) ? 0 : 1;
        const bb = isOpen(b) ? 0 : 1;
        if (aa !== bb) return aa - bb;
        const d = new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        return aa === 0 ? d : -d;
      });
  }, [orders, filter, query, sort]);

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{VIEWS[filter].title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{VIEWS[filter].subtitle}</p>
      </div>

      <Panel className="overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-ink tabular-nums">{visible.length}</span>{" "}
            {visible.length === 1 ? "order" : "orders"}
            {query.trim() && " matching your search"}
          </p>
          <div className="flex gap-2">
            <div className="min-w-0 flex-1 lg:w-72">
              <SearchInput value={query} onChange={setQuery} placeholder="Search order, customer, topic…" />
            </div>
            <select
              aria-label="Sort orders"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className={cn(adminInput, "select-chevron w-auto py-2.5")}
            >
              <option value="deadline">Deadline</option>
              <option value="newest">Newest</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex h-48 items-center justify-center text-muted-foreground">
            <Loader2 className="animate-spin" />
          </div>
        ) : visible.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title={query.trim() ? "No orders found" : VIEWS[filter].empty}
            description={query.trim() ? "Try another search term." : undefined}
          />
        ) : (
          <>
            {/* Desktop table */}
            <table className="hidden w-full text-sm md:table">
              <thead>
                <tr className="border-b border-border bg-secondary/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3 font-semibold">Order</th>
                  <th className="px-3 py-3 font-semibold">Customer</th>
                  <th className="px-3 py-3 font-semibold">Writer</th>
                  <th className="px-3 py-3 font-semibold">Deadline</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                  <th className="px-3 py-3 text-right font-semibold">Price</th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {visible.map((o) => (
                  <tr
                    key={o._id}
                    onClick={() => router.push(`/admin/orders/${o._id}`)}
                    className="cursor-pointer transition-colors hover:bg-secondary/60"
                  >
                    <td className="max-w-[18rem] px-5 py-3.5">
                      <Link
                        href={`/admin/orders/${o._id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="block truncate font-semibold text-ink hover:text-[#3d5afe]"
                      >
                        {o.paperType || o.service || "Order"}
                      </Link>
                      <p className="truncate text-xs text-muted-foreground">
                        {orderNo(o._id)} · {topicOf(o) || o.subject}
                      </p>
                    </td>
                    <td className="px-3 py-3.5">
                      <p className="font-medium text-ink">{o.fullName || "—"}</p>
                      <p className="text-xs text-muted-foreground">{o.email}</p>
                    </td>
                    <td className="px-3 py-3.5">
                      <p className={cn("text-ink", !o.assignedWriter && "text-muted-foreground")}>
                        {o.assignedWriter || "Unassigned"}
                      </p>
                      <p className="text-xs text-muted-foreground">{tierLabel(o.writerTier)}</p>
                    </td>
                    <td className="px-3 py-3.5">
                      {beforeDelivery(o) ? (
                        <DueChip deadline={o.deadline} now={now} />
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {new Date(o.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3.5">
                      <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                    </td>
                    <td className="px-3 py-3.5 text-right font-semibold text-ink tabular-nums">
                      {formatMoney(o.budget || 0, o.currency)}
                    </td>
                    <td className="pr-4 text-muted-foreground">
                      <ChevronRight size={16} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile cards */}
            <ul className="divide-y divide-border md:hidden">
              {visible.map((o) => (
                <li key={o._id}>
                  <Link href={`/admin/orders/${o._id}`} className="block px-4 py-3.5 hover:bg-secondary/60">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-ink">{o.paperType || o.service || "Order"}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {orderNo(o._id)} · {o.fullName}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold text-ink tabular-nums">{formatMoney(o.budget || 0, o.currency)}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                      {beforeDelivery(o) && <DueChip deadline={o.deadline} now={now} />}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </Panel>
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={null}>
      <OrdersInner />
    </Suspense>
  );
}
