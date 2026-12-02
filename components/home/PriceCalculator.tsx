"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

// Per-word rates match the published packages in lib/pricing.ts
// (writing: $100 / 2,000 words, proofreading: $50 / 2,000 words).
const SERVICES = [
  { slug: "essay", label: "Essay or assignment", rate: 0.05 },
  { slug: "research", label: "Research paper", rate: 0.05 },
  { slug: "thesis", label: "Thesis or dissertation", rate: 0.05 },
  { slug: "proofreading", label: "Proofreading & editing", rate: 0.025 },
];

const LEVELS = [
  { label: "High school", factor: 0.9 },
  { label: "Undergraduate", factor: 1 },
  { label: "Master's", factor: 1.2 },
  { label: "PhD", factor: 1.45 },
];

const DEADLINES = [
  { label: "14 days", factor: 1 },
  { label: "7 days", factor: 1.1 },
  { label: "3 days", factor: 1.25 },
  { label: "24 hours", factor: 1.6 },
];

const WORDS_PER_PAGE = 275;

export default function PriceCalculator() {
  const id = useId();
  const [service, setService] = useState(0);
  const [level, setLevel] = useState(1);
  const [words, setWords] = useState(2000);
  const [deadline, setDeadline] = useState(1);

  const price = useMemo(
    () =>
      Math.round(
        words *
          SERVICES[service].rate *
          LEVELS[level].factor *
          DEADLINES[deadline].factor,
      ),
    [service, level, words, deadline],
  );

  const selectClass =
    "w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm text-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground";

  return (
    <div className="rounded-lg border border-border border-t-4 border-t-gold bg-white p-6 shadow-[0_18px_40px_-12px_rgba(19,37,74,0.18)] sm:p-7">
      <h2 className="font-serif text-2xl font-medium text-ink">
        Estimate your price
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Adjust the details to see a guide price.
      </p>

      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor={`${id}-service`} className={labelClass}>
            Type of work
          </label>
          <select
            id={`${id}-service`}
            className={selectClass}
            value={service}
            onChange={(e) => setService(Number(e.target.value))}
          >
            {SERVICES.map((s, i) => (
              <option key={s.slug} value={i}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${id}-level`} className={labelClass}>
              Level
            </label>
            <select
              id={`${id}-level`}
              className={selectClass}
              value={level}
              onChange={(e) => setLevel(Number(e.target.value))}
            >
              {LEVELS.map((l, i) => (
                <option key={l.label} value={i}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-deadline`} className={labelClass}>
              Deadline
            </label>
            <select
              id={`${id}-deadline`}
              className={selectClass}
              value={deadline}
              onChange={(e) => setDeadline(Number(e.target.value))}
            >
              {DEADLINES.map((d, i) => (
                <option key={d.label} value={i}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-words`} className={labelClass}>
            Length:{" "}
            <span className="normal-case tracking-normal text-foreground tabular-nums">
              {words.toLocaleString("en-US")} words (about{" "}
              {Math.max(1, Math.round(words / WORDS_PER_PAGE))} pages)
            </span>
          </label>
          <input
            id={`${id}-words`}
            type="range"
            min={500}
            max={15000}
            step={250}
            value={words}
            onChange={(e) => setWords(Number(e.target.value))}
            className="w-full accent-[hsl(var(--primary))]"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-dashed border-border pt-5">
        <span className="text-sm text-muted-foreground">Estimated price</span>
        <span
          className="font-serif text-4xl font-medium text-ink tabular-nums"
          aria-live="polite"
        >
          ${price.toLocaleString("en-US")}
        </span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        Your final price is confirmed after we review your brief.
      </p>

      <Link
        href={`/order?service=${SERVICES[service].slug}`}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
      >
        Continue to order <ArrowRight size={16} aria-hidden />
      </Link>
    </div>
  );
}
