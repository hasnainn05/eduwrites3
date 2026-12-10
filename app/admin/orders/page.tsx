"use client";

import { useAdminActivity } from "@/components/admin/AdminActivity";
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, Inbox, Loader2, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { useAdminAccount } from "@/components/admin/AdminAccount";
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
  receiptToCheck,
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
  pending: {
    title: "Pending orders",
    subtitle:
      "Not started yet: waiting for payment, or a bank transfer receipt to check. Card payments go straight to Active. Unpaid orders are cancelled after 7 days.",
    empty: "No pending orders.",
  },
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

// "Pending" holds everything not started: unpaid orders and bank transfers to confirm.
const matches = (o: AdminOrder, f: Filter) =>
  f === "all"
    ? true
    : f === "active"
      ? isActive(o)
      : f === "pending"
        ? o.status === "pending" || o.status === "unpaid"
        : o.status === f;

function OrdersInner() {
  const params = useSearchParams();
  const router = useRouter();
  const fromUrl = (): Filter => {
    const v = params.get("status");
    if (v === "in-progress") return "active";
    if (v === "unpaid") return "pending"; // old "Awaiting payment" links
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
  // Super admins can tick orders and delete them together (they go to Deleted orders).
  const canDelete = useAdminAccount().account?.role === "super_admin";
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);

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

  // Only orders still on screen stay ticked.
  const pickedVisible = visible.filter((o) => picked.has(o._id));
  const allPicked = visible.length > 0 && pickedVisible.length === visible.length;
  const toggle = (id: string) =>
    setPicked((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const toggleAll = () => setPicked(allPicked ? new Set() : new Set(visible.map((o) => o._id)));

  const deletePicked = async () => {
    const list = pickedVisible;
    if (!list.length) return;
    const ok = window.confirm(
      `Delete ${list.length} ${list.length === 1 ? "order" : "orders"}?\n\nThey move to "Deleted orders" and are removed for good, with all their files, after 3 days. You can restore them until then, or delete them for good straight away from there.`,
    );
    if (!ok) return;
    setDeleting(true);
    let done = 0;
    for (const o of list) {
      const res = await fetch(`/api/orders/${o._id}`, { method: "DELETE", credentials: "include" }).catch(() => null);
      if (res?.ok) done++;
    }
    setDeleting(false);
    setPicked(new Set());
    setOrders(await loadAdminOrders());
    if (done === list.length) toast.success(`${done} ${done === 1 ? "order" : "orders"} moved to Deleted orders`);
    else toast.error(`${done} of ${list.length} orders deleted. Please try the rest again.`);
  };

  const box = "h-4 w-4 cursor-pointer rounded border-border accent-[#3d5afe]";

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{VIEWS[filter].title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{VIEWS[filter].subtitle}</p>
      </div>

      <Panel className="overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
          {canDelete && pickedVisible.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold text-ink">
                {pickedVisible.length} selected
              </p>
              <button
                type="button"
                disabled={deleting}
                onClick={deletePicked}
                className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                {deleting ? "Deleting…" : `Delete selected (${pickedVisible.length})`}
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setPicked(new Set())}
                className="text-sm font-semibold text-muted-foreground hover:text-ink"
              >
                Clear
              </button>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-ink tabular-nums">{visible.length}</span>{" "}
              {visible.length === 1 ? "order" : "orders"}
              {query.trim() && " matching your search"}
              {canDelete && visible.length > 0 && " · tick orders to delete several at once"}
            </p>
          )}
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
                  {canDelete && (
                    <th className="w-10 pl-5">
                      <input type="checkbox" aria-label="Select all orders" checked={allPicked} onChange={toggleAll} className={box} />
                    </th>
                  )}
                  <th className={cn("py-3 font-semibold", canDelete ? "px-3" : "px-5")}>Order</th>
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
                    className={cn(
                      "cursor-pointer transition-colors hover:bg-secondary/60",
                      picked.has(o._id) && "bg-[#eceeff]/60",
                    )}
                  >
                    {canDelete && (
                      <td className="pl-5" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          aria-label={`Select order ${orderNo(o._id)}`}
                          checked={picked.has(o._id)}
                          onChange={() => toggle(o._id)}
                          className={box}
                        />
                      </td>
                    )}
                    <td className={cn("max-w-[18rem] py-3.5", canDelete ? "px-3" : "px-5")}>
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
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                        {receiptToCheck(o) && <Badge tone="revision">Receipt to check</Badge>}
                        {o.status === "unpaid" && o.paymentChoice === "bank_transfer" && <Badge tone="neutral">Bank transfer</Badge>}
                      </div>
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
                <li key={o._id} className={cn("flex items-start", picked.has(o._id) && "bg-[#eceeff]/60")}>
                  {canDelete && (
                    <input
                      type="checkbox"
                      aria-label={`Select order ${orderNo(o._id)}`}
                      checked={picked.has(o._id)}
                      onChange={() => toggle(o._id)}
                      className={cn(box, "ml-4 mt-4 shrink-0")}
                    />
                  )}
                  <Link href={`/admin/orders/${o._id}`} className="block min-w-0 flex-1 px-4 py-3.5 hover:bg-secondary/60">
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
                      {receiptToCheck(o) && <Badge tone="revision">Receipt to check</Badge>}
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
