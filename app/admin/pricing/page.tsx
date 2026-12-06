"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Info, Loader2, RotateCcw, Save } from "lucide-react";
import { Panel } from "@/components/admin/ui";
import { cn } from "@/lib/utils";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import {
  DEADLINES,
  DEFAULT_PRICES,
  LEVELS,
  WRITER_TIERS,
  formatMoney,
  normalizePrices,
  type OrderType,
  type PriceTable,
} from "@/lib/orderPricing";
import { readDemoPrices, usePrices, writeDemoPrices } from "@/lib/pricingClient";

const TYPES: { id: OrderType; label: string; hint: string }[] = [
  { id: "writing", label: "Writing", hint: "Written from scratch" },
  { id: "editing", label: "Editing & Proofreading", hint: "Improving the student's own text" },
];

type Draft = Record<OrderType, Record<string, string>>;
const toDraft = (p: PriceTable): Draft => ({
  writing: Object.fromEntries(LEVELS.map((l) => [l.value, p.writing[l.value].toFixed(2)])),
  editing: Object.fromEntries(LEVELS.map((l) => [l.value, p.editing[l.value].toFixed(2)])),
});

export default function AdminPricing() {
  const { reload } = usePrices();
  const [saved, setSaved] = useState<PriceTable | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [demo, setDemo] = useState(false);
  const [saving, setSaving] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | undefined>();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/pricing", { credentials: "include" });
        if (res.ok) {
          const data = await res.json();
          const p = normalizePrices(data.prices);
          setSaved(p);
          setDraft(toDraft(p));
          setUpdatedAt(data.updatedAt);
          return;
        }
      } catch {
        /* fall through */
      }
      const p = (DEMO_BYPASS_AUTH && readDemoPrices()) || DEFAULT_PRICES;
      setDemo(DEMO_BYPASS_AUTH);
      setSaved(p);
      setDraft(toDraft(p));
    })();
  }, []);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!draft) return e;
    for (const t of TYPES)
      for (const l of LEVELS) {
        const v = Number(draft[t.id][l.value]);
        if (!draft[t.id][l.value] || !Number.isFinite(v) || v <= 0) e[`${t.id}.${l.value}`] = "Enter a price above 0";
        else if (v > 1000) e[`${t.id}.${l.value}`] = "Max $1,000";
      }
    return e;
  }, [draft]);

  const dirty = useMemo(
    () =>
      !!draft &&
      !!saved &&
      TYPES.some((t) => LEVELS.some((l) => Number(draft[t.id][l.value]) !== saved[t.id][l.value])),
    [draft, saved],
  );

  if (!draft || !saved) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const set = (type: OrderType, level: string, value: string) =>
    setDraft((d) => (d ? { ...d, [type]: { ...d[type], [level]: value.replace(/[^\d.]/g, "") } } : d));

  const save = async () => {
    if (Object.keys(errors).length) return toast.error("Please fix the highlighted prices.");
    const prices = normalizePrices({
      writing: Object.fromEntries(LEVELS.map((l) => [l.value, Number(draft.writing[l.value])])),
      editing: Object.fromEntries(LEVELS.map((l) => [l.value, Number(draft.editing[l.value])])),
    });
    setSaving(true);
    try {
      if (!demo) {
        const res = await fetch("/api/admin/pricing", {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prices }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.message || "Couldn't save prices");
        setUpdatedAt(data.updatedAt);
      } else {
        writeDemoPrices(prices);
      }
      setSaved(prices);
      setDraft(toDraft(prices));
      reload(); // update the calculator and order form straight away
      toast.success(demo ? "Prices saved (demo — in this browser only)" : "Prices saved. The website now uses them.");
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  // Example: 1 double-spaced page, 7-day deadline, Best available writer.
  const sevenDay = DEADLINES.find((d) => d.value === "7d")?.factor ?? 1;

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Pricing</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Price per page for each academic level. Changes apply to the website calculator and order form
            as soon as you save.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setDraft(toDraft(DEFAULT_PRICES))}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
          >
            <RotateCcw size={15} /> Reset to defaults
          </button>
          <button
            onClick={save}
            disabled={saving || !dirty}
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save prices
          </button>
        </div>
      </div>

      <Panel className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50 text-left">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Academic level
                </th>
                {TYPES.map((t) => (
                  <th key={t.id} className="px-5 py-3">
                    <p className="text-sm font-semibold text-ink">{t.label}</p>
                    <p className="text-xs font-normal text-muted-foreground">{t.hint} · per page</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {LEVELS.map((l) => (
                <tr key={l.value}>
                  <th scope="row" className="px-5 py-4 text-left font-semibold text-ink">
                    {l.label}
                  </th>
                  {TYPES.map((t) => {
                    const key = `${t.id}.${l.value}`;
                    const changed = Number(draft[t.id][l.value]) !== saved[t.id][l.value];
                    return (
                      <td key={t.id} className="px-5 py-3 align-top">
                        <div
                          className={cn(
                            "flex max-w-[11rem] items-center rounded-md border bg-white focus-within:border-ink focus-within:ring-2 focus-within:ring-ink/15",
                            errors[key] ? "border-red-300" : changed ? "border-amber-300" : "border-input",
                          )}
                        >
                          <span className="pl-3 text-muted-foreground">$</span>
                          <input
                            inputMode="decimal"
                            aria-label={`${t.label} price per page, ${l.label}`}
                            value={draft[t.id][l.value]}
                            onChange={(e) => set(t.id, l.value, e.target.value)}
                            className="w-full rounded-md bg-transparent px-2 py-2.5 text-sm font-semibold text-ink tabular-nums focus:outline-none"
                          />
                        </div>
                        {errors[key] ? (
                          <p className="mt-1 text-xs text-red-600">{errors[key]}</p>
                        ) : (
                          <p className="mt-1 text-xs text-muted-foreground">
                            7-day deadline: {formatMoney(Number(draft[t.id][l.value]) * sevenDay || 0)}
                          </p>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-secondary/30 px-5 py-3 text-xs text-muted-foreground">
          <span>
            {dirty ? (
              <span className="font-semibold text-amber-700">You have unsaved changes</span>
            ) : updatedAt ? (
              <>Last saved {new Date(updatedAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</>
            ) : demo ? (
              "Demo mode — prices are saved in this browser only"
            ) : (
              "Using the default prices"
            )}
          </span>
          <span>Prices in US dollars</span>
        </div>
      </Panel>

      {/* How the final price is worked out */}
      <Panel className="p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Info size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-ink">How the student&apos;s price is worked out</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Price per page (above) × number of pages, for a double-spaced page of 275 words with a 14-day
              deadline. Single spacing counts as two pages. Shorter deadlines and writer preferences then add:
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deadline</p>
                <ul className="mt-2 divide-y divide-border rounded-lg border border-border text-sm">
                  {DEADLINES.map((d) => (
                    <li key={d.value} className="flex justify-between px-3 py-2">
                      <span className="text-ink">{d.label}</span>
                      <span className="tabular-nums text-muted-foreground">
                        {d.factor === 1 ? "Base price" : `+${Math.round((d.factor - 1) * 100)}%`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Writer preference</p>
                <ul className="mt-2 divide-y divide-border rounded-lg border border-border text-sm">
                  {WRITER_TIERS.map((w) => (
                    <li key={w.value} className="flex justify-between px-3 py-2">
                      <span className="text-ink">{w.label}</span>
                      <span className="tabular-nums text-muted-foreground">
                        {w.factor === 1 ? "Same price" : `+${Math.round((w.factor - 1) * 100)}%`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
