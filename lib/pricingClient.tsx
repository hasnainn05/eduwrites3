"use client";

// Current per-page prices for the browser (calculator, order form, admin),
// loaded once from /api/pricing. Admin > Pricing calls reload() after saving.

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_PRICES, normalizePrices, type PriceTable } from "@/lib/orderPricing";

type Ctx = { prices: PriceTable; ready: boolean; reload: () => void };
const PricingContext = createContext<Ctx>({ prices: DEFAULT_PRICES, ready: false, reload: () => {} });

export function PricingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState({ prices: DEFAULT_PRICES, ready: false });

  const load = useCallback(async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      const res = await fetch("/api/pricing", { cache: "no-store", signal: ctrl.signal });
      if (res.ok) {
        const data = await res.json();
        setState({ prices: normalizePrices(data.prices), ready: true });
        return;
      }
    } catch {
      /* fall back to the defaults below */
    } finally {
      clearTimeout(timer);
    }
    setState({ prices: DEFAULT_PRICES, ready: true });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return <PricingContext.Provider value={{ ...state, reload: load }}>{children}</PricingContext.Provider>;
}

export const usePrices = () => useContext(PricingContext);
