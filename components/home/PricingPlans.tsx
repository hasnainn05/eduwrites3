"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import {
  GENERAL_PRICING_PLANS,
  PROOFREADING_PRICING_PLANS,
} from "@/lib/pricing";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "writing", label: "Writing", plans: GENERAL_PRICING_PLANS, service: "essay" },
  {
    key: "proofreading",
    label: "Proofreading & editing",
    plans: PROOFREADING_PRICING_PLANS,
    service: "proofreading",
  },
] as const;

export default function PricingPlans() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Pricing type"
        className="mx-auto mb-10 flex w-fit rounded-md border border-border bg-white p-1"
      >
        {TABS.map((t, i) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={cn(
              "rounded px-4 py-2 text-sm font-semibold transition-colors",
              active === i
                ? "bg-ink text-white"
                : "text-muted-foreground hover:text-ink",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tab.plans.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-lg border p-6",
              plan.highlighted
                ? "border-ink bg-ink text-white shadow-xl"
                : "border-border bg-white",
            )}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-bold text-ink">
                Most popular
              </span>
            )}
            <h3
              className={cn(
                "font-serif text-xl font-medium",
                plan.highlighted ? "text-white" : "text-ink",
              )}
            >
              {plan.name}
            </h3>
            <p
              className={cn(
                "mt-3 font-serif text-4xl font-medium tabular-nums",
                plan.highlighted ? "text-gold" : "text-ink",
              )}
            >
              {plan.price === 0 ? "Custom" : `$${plan.price}`}
            </p>
            <p
              className={cn(
                "mt-1 text-sm",
                plan.highlighted ? "text-white/70" : "text-muted-foreground",
              )}
            >
              {plan.price === 0
                ? "Quoted for your project"
                : `${plan.words.toLocaleString("en-US")} words · ${plan.delivery}`}
            </p>

            <ul className="mt-6 flex-1 space-y-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm">
                  <Check
                    size={16}
                    aria-hidden
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <span
                    className={
                      plan.highlighted ? "text-white/90" : "text-foreground/80"
                    }
                  >
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={`/order?service=${tab.service}&package=${plan.id}`}
              className={cn(
                "mt-6 rounded-md px-4 py-2.5 text-center text-sm font-semibold transition-colors",
                plan.highlighted
                  ? "bg-gold text-ink hover:bg-gold/90"
                  : "border border-ink text-ink hover:bg-ink hover:text-white",
              )}
            >
              {plan.price === 0 ? "Request a quote" : `Choose ${plan.name}`}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
