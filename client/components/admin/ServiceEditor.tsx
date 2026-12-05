"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Archive,
  Calculator,
  Loader2,
  X,
} from "lucide-react";
import {
  ACADEMIC_LEVELS,
  ACADEMIC_LEVEL_LABELS,
  PRICING_METHODS,
  PRICING_METHOD_LABELS,
  PRICING_METHOD_UNIT,
  type AcademicLevel,
  type PricingMethod,
} from "@/lib/serviceConstants";
import {
  type ServiceDoc,
  type CategoryRef,
  type Currency,
  emptyService,
} from "./serviceTypes";
import { adminInput, adminLabel, btnGhost } from "@/components/admin/ui";
import { ServiceHistory } from "./ServiceHistory";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3246e8] disabled:opacity-60";

type Tab = "details" | "pricing" | "rules" | "status" | "history";

const TABS: { id: Tab; label: string }[] = [
  { id: "details", label: "Details" },
  { id: "pricing", label: "Pricing" },
  { id: "rules", label: "Rules" },
  { id: "status", label: "Status" },
  { id: "history", label: "History" },
];

export function ServiceEditor({
  mode,
  initial,
}: {
  mode: "new" | "edit";
  initial?: ServiceDoc;
}) {
  const router = useRouter();
  const [svc, setSvc] = useState<ServiceDoc>(initial ?? emptyService());
  const [categories, setCategories] = useState<CategoryRef[]>([]);
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [tab, setTab] = useState<Tab>("details");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [c, cur] = await Promise.all([
          fetch("/api/admin/categories", { credentials: "include" }),
          fetch("/api/admin/currencies", { credentials: "include" }),
        ]);
        if (c.ok) setCategories(await c.json());
        if (cur.ok) setCurrencies(await cur.json());
      } catch {
        /* non-fatal */
      }
    })();
  }, []);

  const set = <K extends keyof ServiceDoc>(key: K, value: ServiceDoc[K]) =>
    setSvc((s) => ({ ...s, [key]: value }));

  const categoryId =
    typeof svc.category === "string"
      ? svc.category
      : svc.category?._id ?? "";

  async function handleSave() {
    setError(null);
    if (!svc.name.trim()) {
      setTab("details");
      setError("Service name is required.");
      return;
    }
    setSaving(true);
    try {
      const payload = { ...svc, category: categoryId || null };
      const res =
        mode === "new"
          ? await fetch("/api/admin/services", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify(payload),
            })
          : await fetch(`/api/admin/services/${svc._id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify(payload),
            });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to save service.");
      }
      router.push("/admin/services");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  }

  async function handleArchive() {
    if (!confirm(`Archive "${svc.name}"? It will be hidden from the website and deactivated. You can restore it later.`))
      return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/services/${svc._id}?confirm=true`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Failed to archive.");
      }
      router.push("/admin/services");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to archive.");
    } finally {
      setSaving(false);
    }
  }

  const tabs = mode === "new" ? TABS.filter((t) => t.id !== "history") : TABS;

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/services"
            className="rounded-md border border-border p-2 text-ink transition-colors hover:bg-secondary"
            aria-label="Back to services"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              {mode === "new" ? "New service" : svc.name || "Edit service"}
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {mode === "new"
                ? "Create a service and set its pricing."
                : "Edit details, pricing and rules."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {mode === "edit" && !svc.isArchived && (
            <button onClick={handleArchive} className={btnGhost} disabled={saving}>
              <Archive size={16} /> Archive
            </button>
          )}
          <button onClick={handleSave} className={btnPrimary} disabled={saving}>
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {mode === "new" ? "Create service" : "Save changes"}
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
          <button onClick={() => setError(null)}>
            <X size={16} />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b border-border">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
              tab === t.id
                ? "border-b-[#3d5afe] text-[#3d5afe]"
                : "border-b-transparent text-muted-foreground hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "details" && (
        <DetailsTab svc={svc} set={set} categories={categories} categoryId={categoryId} />
      )}
      {tab === "pricing" && (
        <PricingTab svc={svc} setSvc={setSvc} currencies={currencies} />
      )}
      {tab === "rules" && <RulesTab svc={svc} setSvc={setSvc} />}
      {tab === "status" && <StatusTab svc={svc} set={set} />}
      {tab === "history" && mode === "edit" && <ServiceHistory serviceId={svc._id} />}
    </div>
  );
}

/* ----------------------------- Details ----------------------------- */

function DetailsTab({
  svc,
  set,
  categories,
  categoryId,
}: {
  svc: ServiceDoc;
  set: <K extends keyof ServiceDoc>(k: K, v: ServiceDoc[K]) => void;
  categories: CategoryRef[];
  categoryId: string;
}) {
  return (
    <div className="grid max-w-3xl gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={adminLabel}>Service name *</label>
          <input
            className={adminInput}
            value={svc.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="e.g. Essay"
          />
        </div>
        <div>
          <label className={adminLabel}>Slug (URL)</label>
          <input
            className={adminInput}
            value={svc.slug}
            onChange={(e) => set("slug", e.target.value)}
            placeholder="auto-generated from name if blank"
          />
        </div>
      </div>
      <div>
        <label className={adminLabel}>Page heading (H1)</label>
        <input
          className={adminInput}
          value={svc.h1 ?? ""}
          onChange={(e) => set("h1", e.target.value)}
          placeholder="e.g. Essay writing service"
        />
      </div>
      <div>
        <label className={adminLabel}>Description</label>
        <textarea
          className={`${adminInput} resize-y`}
          rows={4}
          value={svc.description ?? ""}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Shown on the service page and in search results."
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={adminLabel}>Category</label>
          <select
            className={adminInput}
            value={categoryId}
            onChange={(e) => set("category", e.target.value)}
          >
            <option value="">— None —</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={adminLabel}>Pricing method</label>
          <select
            className={adminInput}
            value={svc.pricingMethod}
            onChange={(e) => set("pricingMethod", e.target.value as PricingMethod)}
          >
            {PRICING_METHODS.map((m) => (
              <option key={m} value={m}>
                {PRICING_METHOD_LABELS[m]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className={adminLabel}>Available languages</label>
        <input
          className={adminInput}
          value={svc.languages.join(", ")}
          onChange={(e) =>
            set(
              "languages",
              e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            )
          }
          placeholder="English, French, German"
        />
        <p className="mt-1 text-xs text-muted-foreground">Comma-separated.</p>
      </div>
    </div>
  );
}

/* ----------------------------- Pricing ----------------------------- */

function PricingTab({
  svc,
  setSvc,
  currencies,
}: {
  svc: ServiceDoc;
  setSvc: React.Dispatch<React.SetStateAction<ServiceDoc>>;
  currencies: Currency[];
}) {
  const unit = PRICING_METHOD_UNIT[svc.pricingMethod];
  const isCustom = svc.pricingMethod === "custom_quote";
  const isFixed = svc.pricingMethod === "fixed";
  const activeCurrencies = currencies.filter((c) => c.isActive);
  const symbol =
    activeCurrencies.find((c) => c.code === svc.currency)?.symbol ?? "$";

  const setLevel = (level: AcademicLevel, patch: Partial<ServiceDoc["pricing"][AcademicLevel]>) =>
    setSvc((s) => ({
      ...s,
      pricing: { ...s.pricing, [level]: { ...s.pricing[level], ...patch } },
    }));

  return (
    <div className="grid max-w-3xl gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={adminLabel}>Currency</label>
          <select
            className={adminInput}
            value={svc.currency}
            onChange={(e) => setSvc((s) => ({ ...s, currency: e.target.value }))}
          >
            {(activeCurrencies.length ? activeCurrencies : [{ code: "USD", symbol: "$" } as Currency]).map(
              (c) => (
                <option key={c.code} value={c.code}>
                  {c.code} {c.symbol ? `(${c.symbol})` : ""}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      {isCustom ? (
        <div className="rounded-lg border border-dashed border-border bg-secondary/40 p-5 text-sm text-muted-foreground">
          This service uses <strong className="text-ink">custom quotation</strong>. No automatic
          price is charged — customers submit a request and you quote them directly. Academic-level
          prices are disabled.
        </div>
      ) : (
        <div>
          <p className="mb-2 text-sm font-semibold text-ink">
            Price per academic level{" "}
            <span className="font-normal text-muted-foreground">
              ({isFixed ? "fixed price per order" : `${symbol} per ${unit}`})
            </span>
          </p>
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5 text-left font-semibold">Academic level</th>
                  <th className="px-4 py-2.5 text-left font-semibold">Enabled</th>
                  <th className="px-4 py-2.5 text-left font-semibold">
                    {isFixed ? "Fixed price" : `Price / ${unit}`}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ACADEMIC_LEVELS.map((lvl) => (
                  <tr key={lvl}>
                    <td className="px-4 py-3 font-medium text-ink">
                      {ACADEMIC_LEVEL_LABELS[lvl]}
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-ink"
                        checked={svc.pricing[lvl].enabled}
                        onChange={(e) => setLevel(lvl, { enabled: e.target.checked })}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-muted-foreground">{symbol}</span>
                        <input
                          type="number"
                          min={0}
                          step="0.01"
                          disabled={!svc.pricing[lvl].enabled}
                          className={`${adminInput} max-w-[9rem] disabled:opacity-50`}
                          value={svc.pricing[lvl].amount}
                          onChange={(e) =>
                            setLevel(lvl, { amount: Number(e.target.value) || 0 })
                          }
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!isCustom && <QuotePreview svc={svc} symbol={symbol} />}
    </div>
  );
}

function QuotePreview({ svc, symbol }: { svc: ServiceDoc; symbol: string }) {
  const [level, setLevel] = useState<AcademicLevel>("undergraduate");
  const [qty, setQty] = useState(5);
  const [hours, setHours] = useState<number | "">("");
  const [result, setResult] = useState<null | {
    ok: boolean;
    reason?: string;
    base: number;
    total: number;
    lines: { label: string; amount: number }[];
  }>(null);
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/services/quote-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          service: svc,
          input: { level, quantity: qty, deadlineHours: hours === "" ? undefined : hours },
        }),
      });
      if (res.ok) setResult(await res.json());
    } finally {
      setLoading(false);
    }
  }

  const unit = PRICING_METHOD_UNIT[svc.pricingMethod];

  return (
    <div className="rounded-lg border border-[#3d5afe]/20 bg-[#eceeff]/60 p-5">
      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
        <Calculator size={16} /> Price preview
        <span className="font-normal text-muted-foreground">
          — exactly what a customer would be charged (calculated on the server)
        </span>
      </p>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">Level</label>
          <select
            className={`${adminInput} max-w-[10rem]`}
            value={level}
            onChange={(e) => setLevel(e.target.value as AcademicLevel)}
          >
            {ACADEMIC_LEVELS.map((l) => (
              <option key={l} value={l}>
                {ACADEMIC_LEVEL_LABELS[l]}
              </option>
            ))}
          </select>
        </div>
        {svc.pricingMethod !== "fixed" && (
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              {unit}s
            </label>
            <input
              type="number"
              min={0}
              className={`${adminInput} max-w-[7rem]`}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value) || 0)}
            />
          </div>
        )}
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Deadline (hrs)
          </label>
          <input
            type="number"
            min={0}
            placeholder="none"
            className={`${adminInput} max-w-[7rem]`}
            value={hours}
            onChange={(e) => setHours(e.target.value === "" ? "" : Number(e.target.value))}
          />
        </div>
        <button onClick={run} className={btnGhost} disabled={loading}>
          {loading ? <Loader2 size={15} className="animate-spin" /> : <Calculator size={15} />}
          Calculate
        </button>
      </div>

      {result && (
        <div className="mt-4 rounded-md border border-border bg-white p-4 text-sm">
          {result.ok ? (
            <div className="space-y-1">
              <div className="flex justify-between text-muted-foreground">
                <span>Base</span>
                <span className="tabular-nums">
                  {symbol}
                  {result.base.toFixed(2)}
                </span>
              </div>
              {result.lines.map((l, i) => (
                <div
                  key={i}
                  className={`flex justify-between ${l.amount < 0 ? "text-emerald-700" : "text-amber-700"}`}
                >
                  <span>{l.label}</span>
                  <span className="tabular-nums">
                    {l.amount < 0 ? "−" : "+"}
                    {symbol}
                    {Math.abs(l.amount).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-semibold text-ink">
                <span>Total</span>
                <span className="tabular-nums">
                  {symbol}
                  {result.total.toFixed(2)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">{result.reason}</p>
          )}
        </div>
      )}
    </div>
  );
}

/* ----------------------------- Rules ----------------------------- */

function RulesTab({
  svc,
  setSvc,
}: {
  svc: ServiceDoc;
  setSvc: React.Dispatch<React.SetStateAction<ServiceDoc>>;
}) {
  const r = svc.rules;
  const setRules = (patch: Partial<ServiceDoc["rules"]>) =>
    setSvc((s) => ({ ...s, rules: { ...s.rules, ...patch } }));

  return (
    <div className="grid max-w-3xl gap-8">
      {/* Minimums */}
      <section>
        <h3 className="mb-3 font-serif text-lg font-medium text-ink">Minimum order</h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={adminLabel}>Minimum order quantity</label>
            <input
              type="number"
              min={0}
              className={adminInput}
              value={r.minOrderQuantity}
              onChange={(e) => setRules({ minOrderQuantity: Number(e.target.value) || 0 })}
            />
          </div>
          <div>
            <label className={adminLabel}>Minimum page count</label>
            <input
              type="number"
              min={0}
              className={adminInput}
              value={r.minPageCount}
              onChange={(e) => setRules({ minPageCount: Number(e.target.value) || 0 })}
            />
          </div>
        </div>
      </section>

      {/* Rush surcharges */}
      <RuleList
        title="Rush delivery surcharges"
        addLabel="Add surcharge"
        items={r.rushSurcharges}
        onAdd={() =>
          setRules({
            rushSurcharges: [
              ...r.rushSurcharges,
              { label: "", hours: 24, surchargePct: 0, active: true },
            ],
          })
        }
        onRemove={(i) =>
          setRules({ rushSurcharges: r.rushSurcharges.filter((_, idx) => idx !== i) })
        }
        render={(item, i) => (
          <div className="grid flex-1 gap-2 sm:grid-cols-3">
            <input
              className={adminInput}
              placeholder="Label (e.g. 24 hours)"
              value={item.label}
              onChange={(e) =>
                setRules({
                  rushSurcharges: r.rushSurcharges.map((x, idx) =>
                    idx === i ? { ...x, label: e.target.value } : x
                  ),
                })
              }
            />
            <input
              type="number"
              className={adminInput}
              placeholder="Within hours"
              value={item.hours}
              onChange={(e) =>
                setRules({
                  rushSurcharges: r.rushSurcharges.map((x, idx) =>
                    idx === i ? { ...x, hours: Number(e.target.value) || 0 } : x
                  ),
                })
              }
            />
            <div className="flex items-center gap-1">
              <input
                type="number"
                className={adminInput}
                placeholder="+%"
                value={item.surchargePct}
                onChange={(e) =>
                  setRules({
                    rushSurcharges: r.rushSurcharges.map((x, idx) =>
                      idx === i ? { ...x, surchargePct: Number(e.target.value) || 0 } : x
                    ),
                  })
                }
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
          </div>
        )}
      />

      {/* Discounts */}
      <RuleList
        title="Discounts"
        addLabel="Add discount"
        items={r.discounts}
        onAdd={() =>
          setRules({
            discounts: [
              ...r.discounts,
              { label: "", type: "percent", value: 0, minQuantity: 0, active: true },
            ],
          })
        }
        onRemove={(i) => setRules({ discounts: r.discounts.filter((_, idx) => idx !== i) })}
        render={(item, i) => (
          <div className="grid flex-1 gap-2 sm:grid-cols-4">
            <input
              className={adminInput}
              placeholder="Label"
              value={item.label}
              onChange={(e) =>
                setRules({
                  discounts: r.discounts.map((x, idx) =>
                    idx === i ? { ...x, label: e.target.value } : x
                  ),
                })
              }
            />
            <select
              className={adminInput}
              value={item.type}
              onChange={(e) =>
                setRules({
                  discounts: r.discounts.map((x, idx) =>
                    idx === i ? { ...x, type: e.target.value as "percent" | "fixed" } : x
                  ),
                })
              }
            >
              <option value="percent">% off</option>
              <option value="fixed">Fixed amount</option>
            </select>
            <input
              type="number"
              className={adminInput}
              placeholder="Value"
              value={item.value}
              onChange={(e) =>
                setRules({
                  discounts: r.discounts.map((x, idx) =>
                    idx === i ? { ...x, value: Number(e.target.value) || 0 } : x
                  ),
                })
              }
            />
            <input
              type="number"
              className={adminInput}
              placeholder="Min qty"
              value={item.minQuantity}
              onChange={(e) =>
                setRules({
                  discounts: r.discounts.map((x, idx) =>
                    idx === i ? { ...x, minQuantity: Number(e.target.value) || 0 } : x
                  ),
                })
              }
            />
          </div>
        )}
      />

      {/* Promo */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-ink">Promotional pricing</h3>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 accent-ink"
              checked={r.promo.active}
              onChange={(e) => setRules({ promo: { ...r.promo, active: e.target.checked } })}
            />
            Active
          </label>
        </div>
        {r.promo.active && (
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              className={adminInput}
              placeholder="Label (e.g. Launch offer)"
              value={r.promo.label ?? ""}
              onChange={(e) => setRules({ promo: { ...r.promo, label: e.target.value } })}
            />
            <div className="flex gap-2">
              <select
                className={adminInput}
                value={r.promo.type}
                onChange={(e) =>
                  setRules({ promo: { ...r.promo, type: e.target.value as "percent" | "fixed" } })
                }
              >
                <option value="percent">% off</option>
                <option value="fixed">Fixed amount</option>
              </select>
              <input
                type="number"
                className={adminInput}
                placeholder="Value"
                value={r.promo.value}
                onChange={(e) => setRules({ promo: { ...r.promo, value: Number(e.target.value) || 0 } })}
              />
            </div>
            <div>
              <label className={adminLabel}>Starts</label>
              <input
                type="date"
                className={adminInput}
                value={r.promo.startsAt ? String(r.promo.startsAt).slice(0, 10) : ""}
                onChange={(e) => setRules({ promo: { ...r.promo, startsAt: e.target.value || null } })}
              />
            </div>
            <div>
              <label className={adminLabel}>Ends</label>
              <input
                type="date"
                className={adminInput}
                value={r.promo.endsAt ? String(r.promo.endsAt).slice(0, 10) : ""}
                onChange={(e) => setRules({ promo: { ...r.promo, endsAt: e.target.value || null } })}
              />
            </div>
          </div>
        )}
      </section>

      {/* Language-specific */}
      <ModifierList
        title="Language-specific pricing"
        addLabel="Add language rule"
        placeholder="Language (e.g. French)"
        items={r.languagePricing}
        onChange={(items) => setRules({ languagePricing: items })}
      />

      {/* Country-specific */}
      <ModifierList
        title="Country-specific pricing"
        addLabel="Add country rule"
        placeholder="Country code (e.g. PK)"
        items={r.countryPricing}
        onChange={(items) => setRules({ countryPricing: items })}
      />
    </div>
  );
}

function RuleList<T>({
  title,
  addLabel,
  items,
  onAdd,
  onRemove,
  render,
}: {
  title: string;
  addLabel: string;
  items: T[];
  onAdd: () => void;
  onRemove: (i: number) => void;
  render: (item: T, i: number) => React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-serif text-lg font-medium text-ink">{title}</h3>
        <button onClick={onAdd} className={btnGhost}>
          <Plus size={15} /> {addLabel}
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">None configured.</p>
      ) : (
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              {render(item, i)}
              <button
                onClick={() => onRemove(i)}
                className="mt-1 rounded-md p-2 text-red-500 transition-colors hover:bg-red-50"
                aria-label="Remove"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function ModifierList({
  title,
  addLabel,
  placeholder,
  items,
  onChange,
}: {
  title: string;
  addLabel: string;
  placeholder: string;
  items: { key: string; label?: string; modifierPct: number; active: boolean }[];
  onChange: (items: { key: string; label?: string; modifierPct: number; active: boolean }[]) => void;
}) {
  return (
    <RuleList
      title={title}
      addLabel={addLabel}
      items={items}
      onAdd={() => onChange([...items, { key: "", modifierPct: 0, active: true }])}
      onRemove={(i) => onChange(items.filter((_, idx) => idx !== i))}
      render={(item, i) => (
        <div className="grid flex-1 gap-2 sm:grid-cols-2">
          <input
            className={adminInput}
            placeholder={placeholder}
            value={item.key}
            onChange={(e) =>
              onChange(items.map((x, idx) => (idx === i ? { ...x, key: e.target.value } : x)))
            }
          />
          <div className="flex items-center gap-1">
            <input
              type="number"
              className={adminInput}
              placeholder="+/- %"
              value={item.modifierPct}
              onChange={(e) =>
                onChange(
                  items.map((x, idx) =>
                    idx === i ? { ...x, modifierPct: Number(e.target.value) || 0 } : x
                  )
                )
              }
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
        </div>
      )}
    />
  );
}

/* ----------------------------- Status ----------------------------- */

function StatusTab({
  svc,
  set,
}: {
  svc: ServiceDoc;
  set: <K extends keyof ServiceDoc>(k: K, v: ServiceDoc[K]) => void;
}) {
  return (
    <div className="grid max-w-2xl gap-4">
      <Toggle
        label="Active"
        description="Inactive services are kept but not offered."
        checked={svc.isActive}
        onChange={(v) => set("isActive", v)}
      />
      <Toggle
        label="Visible on website"
        description="Show this service and its price on the public site."
        checked={svc.isVisibleOnSite}
        onChange={(v) => set("isVisibleOnSite", v)}
      />
      {svc.isArchived && (
        <Toggle
          label="Archived"
          description="Archived services are hidden everywhere. Turn off to restore."
          checked={svc.isArchived}
          onChange={(v) => set("isArchived", v)}
        />
      )}
      <div className="max-w-[12rem]">
        <label className={adminLabel}>Display order</label>
        <input
          type="number"
          className={adminInput}
          value={svc.displayOrder}
          onChange={(e) => set("displayOrder", Number(e.target.value) || 0)}
        />
      </div>
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-border bg-white p-4">
      <div>
        <p className="font-semibold text-ink">{label}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-ink" : "bg-slate-300"
        }`}
        aria-pressed={checked}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </label>
  );
}
