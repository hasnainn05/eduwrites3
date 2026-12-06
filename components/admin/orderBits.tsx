"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { timeLeft } from "@/lib/adminOrders";

/** Current time, refreshed on an interval (for countdowns). */
export function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}

/** "in 2d 4h" pill: grey normally, amber under 24h, red when overdue. */
export function DueChip({ deadline, now }: { deadline: string; now: number }) {
  const t = timeLeft(deadline, now);
  const urgent = !t.overdue && t.ms < 24 * 3_600_000;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
        t.overdue
          ? "bg-red-50 text-red-700"
          : urgent
            ? "bg-amber-50 text-amber-700"
            : "bg-secondary text-muted-foreground",
      )}
    >
      {t.text}
    </span>
  );
}
