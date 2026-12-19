"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { ArrowRight, Calculator, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrices } from "@/lib/pricingClient";
import {
  DEFAULT_LANGUAGE,
  FIRST_ORDER_DISCOUNT,
  MAX_PAGES,
  PAPER_TYPES,
  calculatePrice,
  deadlineFactorForHours,
  DATA_ANALYSIS_INCLUDED_PAGES,
  dataAnalysisDays,
  isDataAnalysisPaper,
  wordsFor,
  type OrderType,
  DEFAULT_SPACING,
  LINE_SPACINGS,
  spacingFactor,
  spacingHint,
  type LineSpacing,
} from "@/lib/orderPricing";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";
import { groupedPapers, languages, levels, orderTypes } from "@/lib/i18n/options";
import PagesInput from "@/components/PagesInput";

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
  const { t, lang, href } = useI18n();
  const c = t.calculator;
  const [type, setType] = useState<OrderType>(defaultType);
  const [paper, setPaper] = useState(
    PAPER_TYPES[defaultType].some((p) => p.value === defaultPaper) ? defaultPaper! : PAPER_TYPES[defaultType][0].value,
  );
  const [pages, setPages] = useState(1);
  const [spacing, setSpacing] = useState<LineSpacing>(DEFAULT_SPACING);
  const [level, setLevel] = useState("undergraduate");
  const [language, setLanguage] = useState(DEFAULT_LANGUAGE);
  // Pick any future date from the calendar. Defaults to 14 days out; set on
  // mount so server and client first render the same (no hydration mismatch).
  const [dueDate, setDueDate] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const now = Date.now();
    setDueDate(toDateInput(new Date(now + 14 * 86_400_000)));
    setMinDate(toDateInput(new Date(now + 86_400_000)));
  }, []);

  const hours = useMemo(
    () => (dueDate ? Math.max((new Date(`${dueDate}T23:59`).getTime() - Date.now()) / 3_600_000, 1) : 336),
    [dueDate],
  );
  const deadlineFactor = deadlineFactorForHours(hours);

  // Data analysis: package price; the deadline follows the length (30 pages →
  // 7 days, 50 → 14, more → 30) until the student picks a date themselves.
  const dataAnalysis = type === "writing" && isDataAnalysisPaper(paper);
  const effectivePages = pages * spacingFactor(spacing);
  const standardDays = dataAnalysisDays(effectivePages);
  const [dateTouched, setDateTouched] = useState(false);
  useEffect(() => {
    if (dataAnalysis && !dateTouched) setDueDate(toDateInput(new Date(Date.now() + standardDays * 86_400_000)));
  }, [dataAnalysis, dateTouched, standardDays]);

  const { prices, ready, money } = usePrices();
  const { full, price, volumePercent, volumeFreePages } = useMemo(
    () => calculatePrice({ type, level, pages, spacing, deadlineFactor, prices, dataAnalysis, hours, paper }),
    [type, level, pages, spacing, deadlineFactor, prices, dataAnalysis, hours, paper],
  );

  const switchType = (next: OrderType) => {
    setType(next);
    // Keep the paper type if the other tab offers it, otherwise reset.
    if (!PAPER_TYPES[next].some((p) => p.value === paper)) {
      setPaper(PAPER_TYPES[next][0].value);
    }
  };

  const orderHref = `${href("/order")}?${new URLSearchParams({
    type,
    paper,
    pages: String(pages),
    level,
    language,
    ...(dueDate ? { due: `${dueDate}T23:59` } : {}),
    ...(spacing !== DEFAULT_SPACING ? { spacing } : {}),
  }).toString()}`;

  const clampPages = (n: number) => Math.min(MAX_PAGES, Math.max(1, Math.round(n) || 1));

  const selectClass =
    "select-chevron w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";

  return (
    <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_30px_80px_-20px_rgba(40,10,120,0.55)] ring-[6px] ring-white/20">
      {/* Writing / Editing tabs */}
      <div role="tablist" aria-label={c.typeAria} className="grid grid-cols-2 border-b border-border">
        {orderTypes(t.options).map((o) => (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={type === o.value}
            onClick={() => switchType(o.value)}
            className={cn(
              "relative px-2 py-3 text-center text-sm font-semibold leading-tight transition-colors",
              type === o.value
                ? "bg-white text-[#6d28d9] after:absolute after:inset-x-0 after:bottom-[-1px] after:h-[3px] after:bg-[#6d28d9]"
                : "bg-secondary text-muted-foreground hover:text-ink",
            )}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold tracking-tight text-[#1f1650]">{c.title}</h2>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ede9fe] text-[#6d28d9]" aria-hidden>
            <Calculator size={16} />
          </span>
        </div>

        <div className="mt-3 grid gap-2">
          <label className="sr-only" htmlFor={`${id}-paper`}>
            {c.paper}
          </label>
          <select id={`${id}-paper`} className={selectClass} value={paper} onChange={(e) => setPaper(e.target.value)}>
            {groupedPapers(t.options, type).map((g) =>
              g.label ? (
                <optgroup key={g.label} label={g.label}>
                  {g.items.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.text}
                    </option>
                  ))}
                </optgroup>
              ) : (
                g.items.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.text}
                  </option>
                ))
              ),
            )}
          </select>

          {/* Pages = words, then line-spacing switch below */}
          <div className="rounded-md border border-input p-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`${id}-pages`} className="text-sm font-medium text-ink">
                {c.pages}
              </label>
              <div className="flex items-center gap-2">
                <div className="flex items-center overflow-hidden rounded-md border border-input">
                  <button
                    type="button"
                    aria-label={c.fewerPages}
                    onClick={() => setPages((n) => clampPages(n - 1))}
                    disabled={pages <= 1}
                    className="px-2.5 py-1.5 text-ink hover:bg-secondary disabled:opacity-40"
                  >
                    <Minus size={15} />
                  </button>
                  <PagesInput
                    id={`${id}-pages`}
                    value={pages}
                    onChange={setPages}
                    className="w-14 border-x border-input py-1.5 text-center text-sm font-semibold text-ink tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label={c.morePages}
                    onClick={() => setPages((n) => clampPages(n + 1))}
                    disabled={pages >= MAX_PAGES}
                    className="px-2.5 py-1.5 text-ink hover:bg-secondary disabled:opacity-40"
                  >
                    <Plus size={15} />
                  </button>
                </div>
                <span className="whitespace-nowrap text-sm font-semibold text-ink tabular-nums">
                  = {fill(c.words, { n: wordsFor(pages, spacing).toLocaleString(lang) })}
                </span>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3 border-t border-dashed border-border pt-2">
              <span className="text-xs font-medium text-muted-foreground">{c.spacing}</span>
              <div
                role="radiogroup"
                aria-label={c.spacing}
                dir="ltr"
                className="relative grid grid-cols-3 rounded-full bg-secondary p-1 text-xs font-semibold"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-1 start-1 w-[calc((100%-8px)/3)] rounded-full bg-[#5b21b6] shadow transition-transform duration-200"
                  style={{ transform: `translateX(${LINE_SPACINGS.findIndex((s) => s.value === spacing) * 100}%)` }}
                />
                {LINE_SPACINGS.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={spacing === value}
                    title={spacingHint(c, value)}
                    onClick={() => setSpacing(value)}
                    className={cn(
                      "relative z-10 rounded-full px-3 py-1.5 tabular-nums transition-colors",
                      spacing === value ? "text-white" : "text-muted-foreground hover:text-ink",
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
              <label className="sr-only" htmlFor={`${id}-level`}>
                {c.level}
              </label>
              <select
                id={`${id}-level`}
                className={selectClass}
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                {levels(t.options).map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="sr-only" htmlFor={`${id}-language`}>
                {c.language}
              </label>
              <select
                id={`${id}-language`}
                className={selectClass}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {languages(t.options).map((l) => (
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
            aria-label={c.deadline}
            className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15"
            value={dueDate}
            min={minDate || undefined}
            onChange={(e) => {
              setDueDate(e.target.value || minDate);
              setDateTouched(true);
            }}
          />
        </div>

        {FIRST_ORDER_DISCOUNT > 0 && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-ink">
            {fill(c.firstOrder, { n: Math.round(FIRST_ORDER_DISCOUNT * 100) })}
          </p>
        )}

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-border pt-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{c.estimate}</p>
            {ready ? (
              <>
                <p className="text-3xl font-extrabold tracking-tight text-[#4c1d95] tabular-nums" aria-live="polite">
                  {money(price)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {dataAnalysis
                    ? fill(c.daHint, { pages: DATA_ANALYSIS_INCLUDED_PAGES, days: standardDays })
                    : fill(spacing === "single" ? c.perPageSingle : spacing === "onehalf" ? c.perPageOneHalf : c.perPageDouble, {
                        n: pages,
                        pages: pages === 1 ? c.page : c.pagesWord,
                        price: money(price / pages),
                      })}
                </p>
                {volumePercent > 0 && (
                  <p className="mt-1 text-xs leading-relaxed text-amber-800">
                    {fill(c.volumeNote, { percent: volumePercent, pages: volumeFreePages })}
                  </p>
                )}
                <Link href={href("/pricing")} className="mt-1 inline-block text-xs font-medium text-[#5b21b6] underline-offset-2 hover:underline">
                  {c.seeAllPrices} →
                </Link>
              </>
            ) : (
              <div aria-hidden>
                <div className="mt-1 h-8 w-28 animate-pulse rounded bg-secondary" />
                <div className="mt-2 h-3 w-44 animate-pulse rounded bg-secondary" />
              </div>
            )}
          </div>
          {full !== price && (
            <p className="pb-1.5 text-sm text-muted-foreground line-through tabular-nums">{money(full)}</p>
          )}
        </div>

        <Link
          href={orderHref}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base font-semibold text-white transition-all bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] shadow-[0_10px_24px_-8px_rgba(91,33,182,0.7)] hover:brightness-110"
        >
          {c.proceed}
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
