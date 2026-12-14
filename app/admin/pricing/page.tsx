"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { BarChart3, BookOpen, Info, Layers, Loader2, RotateCcw, Save } from "lucide-react";
import { Panel } from "@/components/admin/ui";
import { cn } from "@/lib/utils";
import {
  DATA_ANALYSIS_INCLUDED_PAGES,
  DEADLINES,
  DEFAULT_PRICES,
  LEVELS,
  WRITER_TIERS,
  formatMoney,
  normalizePrices,
  type OrderType,
  type PriceTable,
  VOLUME_RULES,
  PAGES_PER_DAY_LONG,
} from "@/lib/orderPricing";
import { usePrices } from "@/lib/pricingClient";

const TYPES: { id: OrderType; label: string; hint: string }[] = [
  { id: "writing", label: "Writing", hint: "Written from scratch" },
  { id: "editing", label: "Editing & Proofreading", hint: "Improving the student's own text" },
];

type DataDraft = { base: string; extraPerPage: string; maxRush: string };
type Draft = Record<OrderType, Record<string, string>> & { dataAnalysis: DataDraft; publication: string };
const toDraft = (p: PriceTable): Draft => ({
  writing: Object.fromEntries(LEVELS.map((l) => [l.value, p.writing[l.value].toFixed(2)])),
  editing: Object.fromEntries(LEVELS.map((l) => [l.value, p.editing[l.value].toFixed(2)])),
  dataAnalysis: {
    base: p.dataAnalysis.base.toFixed(2),
    extraPerPage: p.dataAnalysis.extraPerPage.toFixed(2),
    // Shown as a percentage: 0.5 → "50".
    maxRush: String(Math.round(p.dataAnalysis.maxRush * 100)),
  },
  publication: p.publication.toFixed(2),
});
const fromDataDraft = (d: DataDraft) => ({
  base: Number(d.base),
  extraPerPage: Number(d.extraPerPage),
  maxRush: Number(d.maxRush) / 100,
});

export default function AdminPricing() {
  const { reload } = usePrices();
  const [saved, setSaved] = useState<PriceTable | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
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
      // Couldn't load the saved prices: start from the defaults.
      setSaved(DEFAULT_PRICES);
      setDraft(toDraft(DEFAULT_PRICES));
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
    const da = draft.dataAnalysis;
    if (!da.base || !(Number(da.base) > 0)) e["da.base"] = "Enter a price above 0";
    if (da.extraPerPage === "" || !(Number(da.extraPerPage) >= 0)) e["da.extraPerPage"] = "Enter 0 or more";
    if (da.maxRush === "" || !(Number(da.maxRush) >= 0) || Number(da.maxRush) > 500) e["da.maxRush"] = "Between 0 and 500";
    const pub = Number(draft.publication);
    if (!draft.publication || !(pub > 0)) e.publication = "Enter a price above 0";
    else if (pub > 1000) e.publication = "Max $1,000";
    return e;
  }, [draft]);

  const dirty = useMemo(
    () =>
      !!draft &&
      !!saved &&
      (TYPES.some((t) => LEVELS.some((l) => Number(draft[t.id][l.value]) !== saved[t.id][l.value])) ||
        Number(draft.publication) !== saved.publication ||
        (Object.keys(fromDataDraft(draft.dataAnalysis)) as (keyof DataDraft)[]).some(
          (k) => Math.abs(fromDataDraft(draft.dataAnalysis)[k] - saved.dataAnalysis[k]) > 1e-9,
        )),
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
  const setData = (key: keyof DataDraft, value: string) =>
    setDraft((d) => (d ? { ...d, dataAnalysis: { ...d.dataAnalysis, [key]: value.replace(/[^\d.]/g, "") } } : d));

  const save = async () => {
    if (Object.keys(errors).length) return toast.error("Please fix the highlighted prices.");
    const prices = normalizePrices({
      writing: Object.fromEntries(LEVELS.map((l) => [l.value, Number(draft.writing[l.value])])),
      editing: Object.fromEntries(LEVELS.map((l) => [l.value, Number(draft.editing[l.value])])),
      dataAnalysis: fromDataDraft(draft.dataAnalysis),
      publication: Number(draft.publication),
    });
    setSaving(true);
    try {
      const res = await fetch("/api/admin/pricing", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prices }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Couldn't save prices");
      setUpdatedAt(data.updatedAt);
      setSaved(prices);
      setDraft(toDraft(prices));
      reload(); // update the calculator and order form straight away
      toast.success("Prices saved. The website now uses them.");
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
            Price per page for each academic level. Changes apply to the website calculator and order form as soon as
            you save.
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
              <>
                Last saved{" "}
                {new Date(updatedAt).toLocaleString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </>
            ) : (
              "Using the default prices"
            )}
          </span>
          <span>Prices in US dollars</span>
        </div>
      </Panel>

      {/* Large orders in a short time cost more (writing orders). */}
      <Panel className="p-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Layers size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-ink">Large orders</h2>
            <p className="text-sm text-muted-foreground">
              Writing orders with many pages for their deadline cost a little more, on the extra pages only (the
              first pages always cost the normal price). Students see a note suggesting a longer deadline. Default
              deadline for new orders: 14 days.
            </p>
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="py-1.5 pr-3 font-semibold">Deadline</th>
                  <th className="py-1.5 pr-3 font-semibold">Normal price up to</th>
                  <th className="py-1.5 font-semibold">Above that</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {VOLUME_RULES.map((r, i) => (
                  <tr key={r.minHours}>
                    <td className="py-2 pr-3 text-ink">
                      {i === 0 ? "30 days or more" : i === 1 ? "14 to 29 days" : "Under 14 days"}
                    </td>
                    <td className="py-2 pr-3 text-ink tabular-nums">
                      {r.freePages} pages
                      {i === 0 && (
                        <span className="block text-xs text-muted-foreground">
                          +{PAGES_PER_DAY_LONG} per day after that (600 at 60 days, 900 at 90)
                        </span>
                      )}
                    </td>
                    <td className="py-2 text-ink">
                      Each page above +{r.percent}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Panel>

      {/* Research paper for publication: its own price per page */}
      <Panel className="p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <BookOpen size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-ink">Research paper for publication</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Writing orders for a research paper for publication use this price per page at every academic level,
              instead of the table above. Deadline, writer preference and large-order rules apply as usual. Editing
              orders use the normal editing price.
            </p>
            <div className="mt-4 max-w-[14rem]">
              <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground" htmlFor="pub-price">
                Price per page
              </label>
              <div
                className={cn(
                  "mt-1.5 flex items-center rounded-md border bg-white focus-within:border-ink focus-within:ring-2 focus-within:ring-ink/15",
                  errors.publication ? "border-red-300" : Number(draft.publication) !== saved.publication ? "border-amber-300" : "border-input",
                )}
              >
                <span className="pl-3 text-muted-foreground">$</span>
                <input
                  id="pub-price"
                  inputMode="decimal"
                  value={draft.publication}
                  onChange={(e) => setDraft((d) => (d ? { ...d, publication: e.target.value.replace(/[^\d.]/g, "") } : d))}
                  className="w-full rounded-md bg-transparent px-2 py-2.5 text-sm font-semibold text-ink tabular-nums focus:outline-none"
                />
              </div>
              <p className={cn("mt-1 text-xs", errors.publication ? "text-red-600" : "text-muted-foreground")}>
                {errors.publication ?? `7-day deadline: ${formatMoney(Number(draft.publication) * sevenDay || 0)}`}
              </p>
            </div>
          </div>
        </div>
      </Panel>

      {/* Data analysis package */}
      <Panel className="p-5">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
            <BarChart3 size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-ink">Data analysis</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A fixed price instead of a price per page: it covers the analysis (interviews, SPSS, Stata, R, Python,
              NVivo, Excel…) and up to {DATA_ANALYSIS_INCLUDED_PAGES} pages; each page above that adds the price per
              page below. Standard delivery: up to 30 pages 7 days, up to 50 pages 14 days, more 30 days. Academic
              level doesn&apos;t change it; writer preference does.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {(
                [
                  ["base", "Price", "$", `Analysis + up to ${DATA_ANALYSIS_INCLUDED_PAGES} pages`],
                  ["extraPerPage", `Each page above ${DATA_ANALYSIS_INCLUDED_PAGES}`, "$", "Added per extra page"],
                  ["maxRush", "Fastest delivery adds up to", "%", "Less when the deadline is closer to standard"],
                ] as [keyof DataDraft, string, string, string][]
              ).map(([key, label, unit, hint]) => {
                const changed = Math.abs(fromDataDraft(draft.dataAnalysis)[key] - saved.dataAnalysis[key]) > 1e-9;
                return (
                  <div key={key}>
                    <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground" htmlFor={`da-${key}`}>
                      {label}
                    </label>
                    <div
                      className={cn(
                        "mt-1.5 flex items-center rounded-md border bg-white focus-within:border-ink focus-within:ring-2 focus-within:ring-ink/15",
                        errors[`da.${key}`] ? "border-red-300" : changed ? "border-amber-300" : "border-input",
                      )}
                    >
                      {unit === "$" && <span className="pl-3 text-muted-foreground">$</span>}
                      <input
                        id={`da-${key}`}
                        inputMode="decimal"
                        value={draft.dataAnalysis[key]}
                        onChange={(e) => setData(key, e.target.value)}
                        className="w-full rounded-md bg-transparent px-2 py-2.5 text-sm font-semibold text-ink tabular-nums focus:outline-none"
                      />
                      {unit === "%" && <span className="pr-3 text-muted-foreground">%</span>}
                    </div>
                    <p className={cn("mt-1 text-xs", errors[`da.${key}`] ? "text-red-600" : "text-muted-foreground")}>
                      {errors[`da.${key}`] ?? hint}
                    </p>
                  </div>
                );
              })}
            </div>
            {!errors["da.base"] && !errors["da.extraPerPage"] && (
              <p className="mt-4 rounded-md bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
                Examples: 30 pages in 7 days {formatMoney(Number(draft.dataAnalysis.base))} · 50 pages in 14 days{" "}
                {formatMoney(Number(draft.dataAnalysis.base) + 20 * Number(draft.dataAnalysis.extraPerPage))} · 100 pages
                in 30 days {formatMoney(Number(draft.dataAnalysis.base) + 70 * Number(draft.dataAnalysis.extraPerPage))}
              </p>
            )}
          </div>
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
              Price per page (above) × number of pages, for a double-spaced page of 275 words with a 14-day deadline.
              Single spacing counts as two pages. Shorter deadlines and writer preferences then add:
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
