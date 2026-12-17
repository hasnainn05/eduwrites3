"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useAdminActivity } from "@/components/admin/AdminActivity";

type OrderCounts = {
  active: number;
  pending: number;
  unpaid: number;
  newLeads: number;
  followUpsDue: number;
  unreadMail: number;
  newReviews: number;
  revision: number;
  delivered: number;
  completed: number;
  cancelled: number;
  all: number;
};

/**
 * Order counts for the sidebar badges. Refreshed when the admin moves
 * between pages, whenever an order changes (live refresh) and every minute.
 */
export function useOrderCounts(): OrderCounts | null {
  const [counts, setCounts] = useState<OrderCounts | null>(null);
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const activity = useAdminActivity();

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/orders/counts", { credentials: "include", cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((c) => alive && c && setCounts(c))
        .catch(() => {});
    load();
    const t = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [pathname, search, activity]);

  return counts;
}

/** The count for a nav item's ?status= value ("" = all), or undefined. */
export function countFor(counts: OrderCounts | null, status: string | undefined) {
  if (!counts || status === undefined) return undefined;
  return status === "" ? counts.all : counts[status as keyof OrderCounts];
}
