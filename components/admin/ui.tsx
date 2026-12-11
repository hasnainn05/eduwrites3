"use client";

import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A white rounded surface. */
export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-xl border border-border bg-white", className)}>{children}</div>;
}

const badgeMap: Record<string, string> = {
  unpaid: "bg-slate-100 text-slate-700 ring-slate-300",
  lead_new: "bg-sky-50 text-sky-700 ring-sky-200",
  lead_contacted: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  lead_interested: "bg-amber-50 text-amber-800 ring-amber-200",
  lead_follow_up: "bg-orange-50 text-orange-700 ring-orange-200",
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  "in-progress": "bg-blue-50 text-blue-700 ring-blue-200",
  delivered: "bg-violet-50 text-violet-700 ring-violet-200",
  revision: "bg-orange-50 text-orange-700 ring-orange-200",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  cancelled: "bg-red-50 text-red-700 ring-red-200",
  neutral: "bg-secondary text-ink ring-border",
  gold: "bg-gold-soft text-ink ring-gold/30",
};

export function Badge({ tone = "neutral", children }: { tone?: keyof typeof badgeMap; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
        badgeMap[tone] ?? badgeMap.neutral,
      )}
    >
      {children}
    </span>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="relative">
      <svg
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-input bg-white py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15"
      />
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon?: ComponentType<{ size?: number | string; className?: string }>;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      {Icon && (
        <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
          <Icon size={22} />
        </span>
      )}
      <p className="font-serif text-lg font-medium text-ink">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export const adminInput =
  "w-full rounded-md border border-input bg-white px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";
export const adminLabel = "mb-1.5 block text-sm font-medium text-ink";
