"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { ArrowRight, Calculator, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrices } from "@/lib/pricingClient";
import {
  DEFAULT_LANGUAGE,
  FIRST_ORDER_DISCOUNT,
  LANGUAGES,
  LEVELS,
  MAX_PAGES,
  ORDER_TYPES,
  PAPER_TYPES,
  calculatePrice,
  deadlineFactorForHours,
  formatMoney,
  groupedPaperTypes,
  wordsFor,
  type OrderType,
} from "@/lib/orderPricing";

// yyyy-mm-dd for a native <input type="date"> (local time).
function toDateInput(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function PriceCalculator({
  defaultType = "writing",
  defaultPaper,
}: {
  defaultType?: OrderType;
  defaultPaper?: string;
} = {}) {
  const id = useId();
  const [type, setType] = useState<OrderType>(defaultType);
  const [paper, setPaper] = useState(
    PAPER_TYPES[defaultType].some((p) => p.value === defaultPaper)
      ? defaultPaper!
      : PAPER_TYPES[defaultType][0].value,
  );
  const [pages, setPages] = useState(1);
  const [singleSpaced, setSingleSpaced] = useState(false);
  const [level, setLevel] = useState("undergraduate");
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  // Pick any future date from the calendar. Defaults to 7 days out; set on
  // mount so server and client first render the same (no hydration mismatch).
  const [dueDate, setDueDate] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const now = Date.now();
    setDueDate(toDateInput(new Date(now + 7 * 86_400_000)));
    setMinDate(toDateInput(new Date(now + 86_400_000)));
  }, []);

  const deadlineFactor = useMemo(() => {
    const hours = dueDate
      ? (new Date(`${dueDate}T23:59`).getTime() - Date.now()) / 3_600_000
      : 168; // default: 7 days
    return deadlineFactorForHours(Math.max(hours, 1));
  }, [dueDate]);

  const { prices, ready } = usePrices();
  const { full, price } = useMemo(
    () => calculatePrice({ type, level, pages, singleSpaced, deadlineFactor, prices }),
    [type, level, pages, singleSpaced, deadlineFactor, prices],
  );

  const switchType = (next: OrderType) => {
    setType(next);
    // Keep the paper type if the other tab offers it, otherwise reset.
    if (!PAPER_TYPES[next].some((p) => p.value === paper)) {
      setPaper(PAPER_TYPES[next][0].value);
    }
  };

  const orderHref = `/order?${new URLSearchParams({
    type,
    paper,
    pages: String(pages),
    level,
    language,
    ...(dueDate ? { due: `${dueDate}T23:59` } : {}),
    ...(singleSpaced ? { spacing: "single" } : {}),
  }).toString()}`;

  const clampPages = (n: number) => Math.min(MAX_PAGES, Math.max(1, Math.round(n) || 1));

  const selectClass =
    "select-chevron w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";

  return (
    <div className="rounded-lg border border-border bg-white shadow-[0_18px_40px_-12px_rgba(19,37,74,0.18)]">
      {/* Writing / Editing tabs */}
      <div role="tablist" aria-label="Type of order" className="grid grid-cols-2 border-b border-border">
        {ORDER_TYPES.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={type === t.value}
            onClick={() => switchType(t.value)}
            className={cn(
              "relative px-2 py-2.5 text-center text-sm font-semibold leading-tight transition-colors first:rounded-tl-lg last:rounded-tr-lg",
              type === t.value
                ? "bg-white text-ink after:absolute after:inset-x-0 after:bottom-[-1px] after:h-[3px] after:bg-gold"
                : "bg-secondary text-muted-foreground hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-xl font-medium text-ink">Place an order</h2>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-soft text-ink" aria-hidden>
            <Calculator size={16} />
          </span>
        </div>

        <div className="mt-3 grid gap-2">
          <label className="sr-only" htmlFor={`${id}-paper`}>Type of paper</label>
          <select
            id={`${id}-paper`}
            className={selectClass}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            {groupedPaperTypes(type).map((g) =>
              g.label ? (
                <optgroup key={g.label} label={g.label}>
                  {g.items.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </optgroup>
              ) : (
                g.items.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))
              ),
            )}
          </select>

          {/* Pages = words, then line-spacing switch below */}
          <div className="rounded-md border border-input p-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`${id}-pages`} className="text-sm font-medium text-ink">
                Pages
              </label>
              <div className="flex items-center gap-2">
                <div className="flex items-center overflow-hidden rounded-md border border-input">
                  <button
                    type="button"
                    aria-label="Fewer pages"
                    onClick={() => setPages((n) => clampPages(n - 1))}
                    disabled={pages <= 1}
                    className="px-2.5 py-1.5 text-ink hover:bg-secondary disabled:opacity-40"
                  >
                    <Minus size={15} />
                  </button>
                  <input
                    id={`${id}-pages`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={MAX_PAGES}
                    value={pages}
                    onChange={(e) => setPages(clampPages(Number(e.target.value)))}
                    className="w-12 border-x border-input py-1.5 text-center text-sm font-semibold text-ink tabular-nums [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="More pages"
                    onClick={() => setPages((n) => clampPages(n + 1))}
                    disabled={pages >= MAX_PAGES}
                    className="px-2.5 py-1.5 text-ink hover:bg-secondary disabled:opacity-40"
                  >
                    <Plus size={15} />
                  </button>
                </div>
                <span className="whitespace-nowrap text-sm font-semibold text-ink tabular-nums">
                  = {wordsFor(pages, singleSpaced).toLocaleString("en-US")} words
                </span>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 border-t border-dashed border-border pt-2">
              <span className="text-xs font-medium text-muted-foreground">Line spacing</span>
              <div
                role="radiogroup"
                aria-label="Line spacing"
                className="relative grid grid-cols-2 rounded-full bg-secondary p-1 text-xs font-semibold"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink shadow transition-transform duration-200",
                    singleSpaced && "translate-x-full",
                  )}
                />
                {(
                  [
                    [
                      false,
                      "Double line",
                      "Double line spacing — like 2.0 line spacing in MS Word. About 275 words per page.",
                    ],
                    [
                      true,
                      "Single line",
                      "Single line spacing — like 1.0 line spacing in MS Word. About 550 words per page.",
                    ],
                  ] as const
                ).map(([value, label, hint]) => (
                  <button
                    key={label}
                    type="button"
                    role="radio"
                    aria-checked={singleSpaced === value}
                    title={hint}
                    onClick={() => setSingleSpaced(value)}
                    className={cn(
                      "relative z-10 rounded-full px-3 py-1.5 transition-colors",
                      singleSpaced === value ? "text-white" : "text-muted-foreground hover:text-ink",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="sr-only" htmlFor={`${id}-level`}>Academic level</label>
              <select
                id={`${id}-level`}
                className={selectClass}
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                {LEVELS.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="sr-only" htmlFor={`${id}-language`}>Language</label>
              <select
                id={`${id}-language`}
                className={selectClass}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <input
            id={`${id}-deadline`}
            type="date"
            aria-label="Deadline"
            className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15"
            value={dueDate}
            min={minDate || undefined}
            onChange={(e) => setDueDate(e.target.value || minDate)}
          />
        </div>

        {FIRST_ORDER_DISCOUNT > 0 && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-ink">
            {Math.round(FIRST_ORDER_DISCOUNT * 100)}% off your first order
          </p>
        )}

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-border pt-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Estimated price</p>
            {ready ? (
              <>
                <p className="font-serif text-3xl font-medium text-ink tabular-nums" aria-live="polite">
                  {formatMoney(price)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {pages} {pages === 1 ? "page" : "pages"} × {formatMoney(price / pages)} per{" "}
                  {singleSpaced ? "single" : "double"}-spaced page
                </p>
              </>
            ) : (
              <div aria-hidden>
                <div className="mt-1 h-8 w-28 animate-pulse rounded bg-secondary" />
                <div className="mt-2 h-3 w-44 animate-pulse rounded bg-secondary" />
              </div>
            )}
          </div>
          {full !== price && (
            <p className="pb-1.5 text-sm text-muted-foreground line-through tabular-nums">
              {formatMoney(full)}
            </p>
          )}
        </div>

        <Link
          href={orderHref}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold transition-colors bg-[#ff6d1b] text-white hover:bg-[#f05f0e]"
        >
          Proceed
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
