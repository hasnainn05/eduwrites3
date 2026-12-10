"use client";

// Current per-page prices for the browser (calculator, order form, admin),
// loaded once from /api/pricing. Admin > Pricing calls reload() after saving.

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_PRICES, formatMoney, normalizePrices, type PriceTable } from "@/lib/orderPricing";
import { asCurrency, type Currency } from "@/lib/currency";

type Ctx = {
  prices: PriceTable;
  ready: boolean;
  /** £ in the UK, € elsewhere in Europe, $ everywhere else. */
  currency: Currency;
  /** Format an amount in the visitor's currency. */
  money: (value: number) => string;
  /** Ways to pay that are switched on: card (Stripe) and bank transfer. */
  payments: Payments;
  reload: () => void;
};
export type Payments = { card: boolean; bank: boolean };
const NO_PAYMENTS: Payments = { card: false, bank: false };
const PricingContext = createContext<Ctx>({
  prices: DEFAULT_PRICES,
  ready: false,
  currency: "USD",
  money: (v) => formatMoney(v),
  payments: NO_PAYMENTS,
  reload: () => {},
});

export function PricingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ prices: PriceTable; ready: boolean; currency: Currency; payments: Payments }>({
    prices: DEFAULT_PRICES,
    ready: false,
    currency: "USD",
    payments: NO_PAYMENTS,
  });

  const load = useCallback(async () => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    try {
      const res = await fetch("/api/pricing", { cache: "no-store", signal: ctrl.signal });
      if (res.ok) {
        const data = await res.json();
        setState({
          prices: normalizePrices(data.prices),
          ready: true,
          currency: asCurrency(data.currency),
          payments: { card: Boolean(data.payments?.card), bank: Boolean(data.payments?.bank) },
        });
        return;
      }
    } catch {
      /* fall back to the defaults below */
    } finally {
      clearTimeout(timer);
    }
    setState((s) => ({ ...s, prices: DEFAULT_PRICES, ready: true }));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const money = useCallback((v: number) => formatMoney(v, state.currency), [state.currency]);
  return <PricingContext.Provider value={{ ...state, money, reload: load }}>{children}</PricingContext.Provider>;
}

export const usePrices = () => useContext(PricingContext);
