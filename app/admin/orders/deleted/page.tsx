"use client";

import { useAdminActivity } from "@/components/admin/AdminActivity";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { Loader2, RotateCcw, Trash2 } from "lucide-react";
import { Badge, EmptyState, Panel } from "@/components/admin/ui";
import { useNow } from "@/components/admin/orderBits";
import { formatMoney } from "@/lib/orderPricing";
import { STATUS_META, orderNo, topicOf, type AdminOrder } from "@/lib/adminOrders";
import { useAdminAccount } from "@/components/admin/AdminAccount";

/** "2 days 5 h" until the order is removed for good. */
function timeUntil(iso: string | undefined, now: number) {
  if (!iso) return "";
  const ms = new Date(iso).getTime() - now;
  if (ms <= 0) return "any moment now";
  const h = Math.floor(ms / 3_600_000);
  const d = Math.floor(h / 24);
  if (d >= 1) return `${d} day${d === 1 ? "" : "s"} ${h % 24} h`;
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return h >= 1 ? `${h} h ${m} min` : `${m} min`;
}

const shortDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
    : "—";

export default function DeletedOrders() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const isSuper = useAdminAccount().account?.role === "super_admin";
  const now = useNow();

  // Reload whenever an order changes (live refresh).
  const activity = useAdminActivity();
  useEffect(() => {
    fetch("/api/orders/deleted", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => setOrders(Array.isArray(list) ? list : []))
      .catch(() => toast.error("Couldn't load deleted orders. Please refresh."))
      .finally(() => setLoading(false));
  }, [activity]);

  const restore = async (o: AdminOrder) => {
    setBusy(o._id);
    try {
      const res = await fetch(`/api/orders/${o._id}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "restore" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Couldn't restore the order");
      setOrders((list) => list.filter((x) => x._id !== o._id));
      toast.success(`Order ${orderNo(o._id)} restored`);
    } catch (e: any) {
      toast.error(e?.message || "Couldn't restore the order");
    } finally {
      setBusy(null);
    }
  };

  const deleteNow = async (o: AdminOrder) => {
    const ok = window.confirm(
      `Delete order ${orderNo(o._id)} permanently now?\n\nThe order and all its files will be removed and can't be recovered.`,
    );
    if (!ok) return;
    setBusy(o._id);
    try {
      const res = await fetch(`/api/orders/${o._id}?permanent=1`, { method: "DELETE", credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Couldn't delete the order");
      setOrders((list) => list.filter((x) => x._id !== o._id));
      toast.success(`Order ${orderNo(o._id)} deleted permanently`);
    } catch (e: any) {
      toast.error(e?.message || "Couldn't delete the order");
    } finally {
      setBusy(null);
    }
  };

  const deleteAllNow = async () => {
    const list = orders;
    if (!list.length) return;
    const ok = window.confirm(
      `Delete all ${list.length} ${list.length === 1 ? "order" : "orders"} in Deleted orders permanently now?\n\nThey and all their files will be removed and can't be recovered.`,
    );
    if (!ok) return;
    setBusy("all");
    let done = 0;
    for (const o of list) {
      const res = await fetch(`/api/orders/${o._id}?permanent=1`, { method: "DELETE", credentials: "include" }).catch(
        () => null,
      );
      if (res?.ok) {
        done++;
        setOrders((cur) => cur.filter((x) => x._id !== o._id));
      }
    }
    setBusy(null);
    if (done === list.length) toast.success(`${done} ${done === 1 ? "order" : "orders"} deleted permanently`);
    else toast.error(`${done} of ${list.length} deleted. Please try the rest again.`);
  };

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Deleted orders</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Deleted orders stay here for 3 days, then they and their files are removed for good. Restore an order to
            bring it back, or delete it now.
          </p>
        </div>
        {isSuper && orders.length > 0 && (
          <button
            disabled={busy !== null}
            onClick={deleteAllNow}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {busy === "all" ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
            {busy === "all" ? "Deleting…" : `Delete all now (${orders.length})`}
          </button>
        )}
      </div>

      <Panel className="overflow-hidden">
        {loading ? (
          <div className="flex h-48 items-center justify-center text-muted-foreground">
            <Loader2 className="animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            icon={Trash2}
            title="No deleted orders"
            description="Orders you delete will wait here for 3 days."
          />
        ) : (
          <ul className="divide-y divide-border">
            {orders.map((o) => (
              <li
                key={o._id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/admin/orders/${o._id}`}
                      className="truncate font-semibold text-ink hover:text-[#3d5afe]"
                    >
                      {o.paperType || o.service || "Order"}
                    </Link>
                    <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {orderNo(o._id)} · {o.fullName || o.email || "—"} · {formatMoney(o.budget || 0, o.currency)}
                    {topicOf(o) ? ` · ${topicOf(o)}` : ""}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Deleted {shortDate(o.deletedAt)}
                    {o.deletedBy ? ` by ${o.deletedBy}` : ""} ·{" "}
                    <span className="font-semibold text-red-600">Removed for good in {timeUntil(o.purgeAt, now)}</span>
                  </p>
                </div>
                {isSuper && (
                  <div className="flex shrink-0 gap-2">
                    <button
                      disabled={busy !== null}
                      onClick={() => restore(o)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-3.5 py-2 text-sm font-semibold text-ink hover:bg-secondary disabled:opacity-60"
                    >
                      {busy === o._id ? <Loader2 size={15} className="animate-spin" /> : <RotateCcw size={15} />}
                      Restore
                    </button>
                    <button
                      disabled={busy !== null}
                      onClick={() => deleteNow(o)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-white px-3.5 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
                    >
                      <Trash2 size={15} />
                      Delete now
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
