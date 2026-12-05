"use client";

import { useEffect, useState } from "react";
import { History, Loader2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { EmptyState } from "@/components/admin/ui";
import type { PriceLog } from "./serviceTypes";

const ACTION_LABEL: Record<string, { label: string; tone: string }> = {
  create: { label: "Created", tone: "bg-blue-50 text-blue-700 ring-blue-200" },
  update: { label: "Updated", tone: "bg-slate-100 text-slate-700 ring-slate-200" },
  "pricing-update": { label: "Pricing changed", tone: "bg-gold-soft text-ink ring-gold/40" },
  "status-change": { label: "Status changed", tone: "bg-slate-100 text-slate-700 ring-slate-200" },
  archive: { label: "Archived", tone: "bg-amber-50 text-amber-700 ring-amber-200" },
  unarchive: { label: "Restored", tone: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  delete: { label: "Deleted", tone: "bg-red-50 text-red-700 ring-red-200" },
};

type LevelPricing = { pricing?: Record<string, { amount?: number; enabled?: boolean }> };

/** Summarise per-level price differences between two snapshots. */
function priceDiff(before: unknown, after: unknown): string[] {
  const b = (before as LevelPricing)?.pricing;
  const a = (after as LevelPricing)?.pricing;
  if (!a) return [];
  const out: string[] = [];
  for (const lvl of Object.keys(a)) {
    const ba = b?.[lvl]?.amount;
    const aa = a[lvl]?.amount;
    if (ba !== aa) out.push(`${lvl}: ${ba ?? "—"} → ${aa ?? "—"}`);
  }
  return out;
}

export function ServiceHistory({ serviceId }: { serviceId: string }) {
  const [logs, setLogs] = useState<PriceLog[] | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/admin/services/${serviceId}/history`, {
          credentials: "include",
        });
        setLogs(res.ok ? await res.json() : []);
      } catch {
        setLogs([]);
      }
    })();
  }, [serviceId]);

  if (logs === null) {
    return (
      <div className="flex items-center gap-2 p-8 text-sm text-muted-foreground">
        <Loader2 size={16} className="animate-spin" /> Loading history…
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <EmptyState
        icon={History}
        title="No history yet"
        description="Changes to this service and its pricing will appear here."
      />
    );
  }

  return (
    <div className="space-y-3">
      {logs.map((log) => {
        const meta = ACTION_LABEL[log.action] ?? ACTION_LABEL.update;
        const diffs = log.action === "pricing-update" ? priceDiff(log.before, log.after) : [];
        return (
          <div key={log._id} className="rounded-lg border border-border bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${meta.tone}`}
              >
                {meta.label}
              </span>
              <span className="text-xs text-muted-foreground">{formatDate(log.createdAt)}</span>
            </div>
            <p className="mt-2 text-sm text-ink">
              {log.changedByName || log.changedByEmail || "An administrator"}
              {log.changedByEmail && log.changedByName ? (
                <span className="text-muted-foreground"> · {log.changedByEmail}</span>
              ) : null}
            </p>
            {diffs.length > 0 && (
              <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                {diffs.map((d, i) => (
                  <li key={i} className="font-mono">
                    {d}
                  </li>
                ))}
              </ul>
            )}
            {log.note && <p className="mt-2 text-sm text-muted-foreground">“{log.note}”</p>}
          </div>
        );
      })}
    </div>
  );
}
