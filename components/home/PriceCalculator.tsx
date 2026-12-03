"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowRight, Calculator } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEADLINES,
  FIRST_ORDER_DISCOUNT,
  LEVELS,
  ORDER_TYPES,
  PAPER_TYPES,
  calculatePrice,
  formatMoney,
  wordsFor,
  type OrderType,
} from "@/lib/orderPricing";

const PAGE_OPTIONS = Array.from({ length: 60 }, (_, i) => i + 1);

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
  const [level, setLevel] = useState("undergraduate");
  const [deadline, setDeadline] = useState("7d");

  const { full, price } = useMemo(
    () =>
      calculatePrice({
        type,
        level,
        pages,
        deadlineFactor: DEADLINES.find((d) => d.value === deadline)?.factor ?? 1,
      }),
    [type, level, pages, deadline],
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
    deadline,
  }).toString()}`;

  const selectClass =
    "w-full appearance-none rounded-md border border-input bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235a6378%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_12px_center] bg-no-repeat px-3.5 py-3 pr-9 text-sm text-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";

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
              "relative py-3.5 text-sm font-semibold transition-colors first:rounded-tl-lg last:rounded-tr-lg",
              type === t.value
                ? "bg-white text-ink after:absolute after:inset-x-0 after:bottom-[-1px] after:h-[3px] after:bg-gold"
                : "bg-secondary text-muted-foreground hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-medium text-ink">Place an order</h2>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-soft text-ink" aria-hidden>
            <Calculator size={18} />
          </span>
        </div>

        <div className="mt-5 grid gap-3">
          <label className="sr-only" htmlFor={`${id}-paper`}>Type of paper</label>
          <select
            id={`${id}-paper`}
            className={selectClass}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            {PAPER_TYPES[type].map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor={`${id}-pages`}>Length</label>
          <select
            id={`${id}-pages`}
            className={selectClass}
            value={pages}
            onChange={(e) => setPages(Number(e.target.value))}
          >
            {PAGE_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "page" : "pages"} / {wordsFor(n).toLocaleString("en-US")} words
              </option>
            ))}
          </select>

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

          <label className="sr-only" htmlFor={`${id}-deadline`}>Deadline</label>
          <select
            id={`${id}-deadline`}
            className={selectClass}
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          >
            {DEADLINES.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        {FIRST_ORDER_DISCOUNT > 0 && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-ink">
            {Math.round(FIRST_ORDER_DISCOUNT * 100)}% off your first order
          </p>
        )}

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-dashed border-border pt-5">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Estimated price</p>
            <p className="font-serif text-4xl font-medium text-ink tabular-nums" aria-live="polite">
              {formatMoney(price)}
            </p>
          </div>
          {full !== price && (
            <p className="pb-1.5 text-sm text-muted-foreground line-through tabular-nums">
              {formatMoney(full)}
            </p>
          )}
        </div>

        <Link
          href={orderHref}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-gold/90"
        >
          {type === "writing" ? "Write my paper" : "Edit my paper"}
          <ArrowRight size={16} aria-hidden />
        </Link>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          No payment needed now. We confirm the price after reviewing your brief.
        </p>
      </div>
    </div>
  );
}
