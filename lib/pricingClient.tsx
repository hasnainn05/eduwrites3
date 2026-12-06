"use client";

// Current per-page prices for the browser (calculator, order form, admin).
// Loaded once from /api/pricing. In demo mode with no database, prices saved
// in Admin > Pricing are kept in this browser so the effect can be previewed.

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { DEFAULT_PRICES, normalizePrices, type PriceTable } from "@/lib/orderPricing";

const DEMO_KEY = "eduwrites-demo-prices";

type Ctx = { prices: PriceTable; ready: boolean; source: "db" | "default" | "demo"; reload: () => void };
const PricingContext = createContext<Ctx>({ prices: DEFAULT_PRICES, ready: false, source: "default", reload: () => {} });

export function readDemoPrices(): PriceTable | null {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    return raw ? normalizePrices(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function writeDemoPrices(prices: PriceTable) {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify(prices));
  } catch {
    /* storage unavailable */
  }
}

export function PricingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<Ctx, "reload">>({ prices: DEFAULT_PRICES, ready: false, source: "default" });

  const load = useCallback(async () => {
    // Demo previews: show prices saved in this browser immediately.
    if (DEMO_BYPASS_AUTH) {
      const demo = readDemoPrices();
      if (demo) setState({ prices: demo, ready: true, source: "demo" });
    }
    let next: Omit<Ctx, "reload"> = { prices: DEFAULT_PRICES, ready: true, source: "default" };
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      const res = await fetch("/api/pricing", { cache: "no-store", signal: ctrl.signal });
      if (res.ok) {
        const data = await res.json();
        next = { prices: normalizePrices(data.prices), ready: true, source: data.source === "db" ? "db" : "default" };
      }
    } catch {
      /* use defaults */
    } finally {
      clearTimeout(timer);
    }
    if (next.source !== "db" && DEMO_BYPASS_AUTH) {
      const demo = readDemoPrices();
      if (demo) next = { prices: demo, ready: true, source: "demo" };
    }
    setState(next);
  }, []);

  useEffect(() => {
    load();
    // Never leave prices hidden for long if the request hangs.
    const t = setTimeout(() => setState((s) => (s.ready ? s : { ...s, ready: true })), 4000);
    return () => clearTimeout(t);
  }, [load]);

  return <PricingContext.Provider value={{ ...state, reload: load }}>{children}</PricingContext.Provider>;
}

export const usePrices = () => useContext(PricingContext);
