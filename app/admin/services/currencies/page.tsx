"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2, Check, Loader2, Star } from "lucide-react";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import {
  SearchInput,
  adminInput,
  adminLabel,
  btnGhost,
  EmptyState,
} from "@/components/admin/ui";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3246e8] disabled:opacity-60";
import { Coins } from "lucide-react";
import type { Currency } from "@/client/components/admin/serviceTypes";

export default function CurrenciesPage() {
  const router = useRouter();
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ code: "", name: "", symbol: "", rateToBase: 1 });
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/currencies", { credentials: "include" });
      if (res.status === 401 || res.status === 403) {
        if (DEMO_BYPASS_AUTH) {
          setCurrencies([]);
          return;
        }
        router.replace("/login");
        return;
      }
      const data = await res.json();
      if (Array.isArray(data)) setCurrencies(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function patch(id: string, body: Partial<Currency>) {
    await fetch(`/api/admin/currencies/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    });
    load();
  }

  async function add() {
    setError(null);
    if (!draft.code.trim()) {
      setError("Currency code is required.");
      return;
    }
    const res = await fetch("/api/admin/currencies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(draft),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setError(d.message || "Failed to add currency.");
      return;
    }
    setDraft({ code: "", name: "", symbol: "", rateToBase: 1 });
    setAdding(false);
    load();
  }

  async function remove(c: Currency) {
    if (!confirm(`Remove ${c.code}?`)) return;
    const res = await fetch(`/api/admin/currencies/${c._id}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      alert(d.message || "Failed to remove currency.");
      return;
    }
    load();
  }

  const filtered = currencies.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      (c.name ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/services"
          className="rounded-md border border-border p-2 text-ink transition-colors hover:bg-secondary"
          aria-label="Back to services"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Currencies</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            The base currency is used for all prices. Add more to support other markets later.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md flex-1">
          <SearchInput value={search} onChange={setSearch} placeholder="Search currencies…" />
        </div>
        <button onClick={() => setAdding((v) => !v)} className={btnPrimary}>
          <Plus size={16} /> Add currency
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {adding && (
        <div className="grid gap-3 rounded-xl border border-border bg-white p-4 sm:grid-cols-5 sm:items-end">
          <div>
            <label className={adminLabel}>Code</label>
            <input
              className={adminInput}
              placeholder="EUR"
              value={draft.code}
              onChange={(e) => setDraft({ ...draft, code: e.target.value.toUpperCase() })}
            />
          </div>
          <div>
            <label className={adminLabel}>Name</label>
            <input
              className={adminInput}
              placeholder="Euro"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </div>
          <div>
            <label className={adminLabel}>Symbol</label>
            <input
              className={adminInput}
              placeholder="€"
              value={draft.symbol}
              onChange={(e) => setDraft({ ...draft, symbol: e.target.value })}
            />
          </div>
          <div>
            <label className={adminLabel}>Rate to base</label>
            <input
              type="number"
              step="0.0001"
              className={adminInput}
              value={draft.rateToBase}
              onChange={(e) => setDraft({ ...draft, rateToBase: Number(e.target.value) || 1 })}
            />
          </div>
          <button onClick={add} className={btnPrimary}>
            <Check size={16} /> Save
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-2 p-10 text-sm text-muted-foreground">
          <Loader2 size={16} className="animate-spin" /> Loading…
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Coins} title="No currencies" description="Add a currency to get started." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-semibold">Currency</th>
                <th className="px-5 py-3 font-semibold">Symbol</th>
                <th className="px-5 py-3 font-semibold">Rate to base</th>
                <th className="px-5 py-3 font-semibold">Active</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((c) => (
                <tr key={c._id} className="hover:bg-secondary/40">
                  <td className="px-5 py-4">
                    <span className="font-semibold text-ink">{c.code}</span>
                    {c.isBase && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-gold-soft px-2 py-0.5 text-xs font-semibold text-ink ring-1 ring-inset ring-gold/40">
                        <Star size={11} /> Base
                      </span>
                    )}
                    {c.name && <p className="mt-0.5 text-xs text-muted-foreground">{c.name}</p>}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{c.symbol}</td>
                  <td className="px-5 py-4">
                    <input
                      type="number"
                      step="0.0001"
                      disabled={c.isBase}
                      defaultValue={c.rateToBase}
                      onBlur={(e) => patch(c._id, { rateToBase: Number(e.target.value) || 1 })}
                      className={`${adminInput} max-w-[8rem] disabled:opacity-50`}
                    />
                  </td>
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-ink"
                      checked={c.isActive}
                      disabled={c.isBase}
                      onChange={(e) => patch(c._id, { isActive: e.target.checked })}
                    />
                  </td>
                  <td className="px-5 py-4 text-right">
                    {!c.isBase && (
                      <button
                        onClick={() => remove(c)}
                        className="rounded-md p-2 text-red-500 transition-colors hover:bg-red-50"
                        title="Remove"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
