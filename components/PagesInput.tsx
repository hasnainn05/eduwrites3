"use client";

import { useEffect, useState } from "react";
import { MAX_PAGES } from "@/lib/orderPricing";

/**
 * Number-of-pages box: the student can clear it and type any number (e.g.
 * delete "1" and type "50"). While typing, every valid number is applied
 * right away; an empty box goes back to 1 when they leave it.
 */
export default function PagesInput({
  value,
  onChange,
  id,
  label,
  className,
}: {
  value: number;
  onChange: (pages: number) => void;
  id?: string;
  label?: string;
  className?: string;
}) {
  const [draft, setDraft] = useState(String(value));
  // Follow changes from the + / − buttons.
  useEffect(() => setDraft((d) => (Number(d) === value ? d : String(value))), [value]);

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      autoComplete="off"
      aria-label={label}
      value={draft}
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, "").slice(0, String(MAX_PAGES).length);
        setDraft(digits);
        const n = Number(digits);
        if (n >= 1) onChange(Math.min(n, MAX_PAGES));
      }}
      onBlur={() => {
        const n = Math.min(Math.max(Number(draft) || 1, 1), MAX_PAGES);
        setDraft(String(n));
        if (n !== value) onChange(n);
      }}
      className={className}
    />
  );
}
