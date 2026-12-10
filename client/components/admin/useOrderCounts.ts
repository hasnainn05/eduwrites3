"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { demoAdminOrders } from "@/lib/adminOrders";

export type OrderCounts = { active: number; pending: number; completed: number; cancelled: number; all: number };

function demoCounts(): OrderCounts {
  const list = demoAdminOrders();
  const n = (s: string) => list.filter((o) => o.status === s).length;
  return { active: n("in-progress"), pending: n("pending"), completed: n("completed"), cancelled: n("cancelled"), all: list.length };
}

/**
 * Order counts for the sidebar badges. Refreshed when the admin moves
 * between pages (so a status change shows up) and every minute.
 */
export function useOrderCounts(): OrderCounts | null {
  const [counts, setCounts] = useState<OrderCounts | null>(null);
  const pathname = usePathname();
  const search = useSearchParams().toString();

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/orders/counts", { credentials: "include", cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((c) => {
          if (!alive) return;
          if (c) setCounts(c);
          else if (DEMO_BYPASS_AUTH) setCounts(demoCounts());
        })
        .catch(() => alive && DEMO_BYPASS_AUTH && setCounts(demoCounts()));
    load();
    const t = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, [pathname, search]);

  return counts;
}

/** The count for a nav item's ?status= value ("" = all), or undefined. */
export function countFor(counts: OrderCounts | null, status: string | undefined) {
  if (!counts || status === undefined) return undefined;
  return status === "" ? counts.all : counts[status as keyof OrderCounts];
}
