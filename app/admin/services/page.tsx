"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Archive,
  ArchiveRestore,
  ChevronUp,
  ChevronDown,
  Coins,
  Loader2,
  EyeOff,
} from "lucide-react";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import {
  PRICING_METHOD_LABELS,
  PRICING_METHOD_UNIT,
} from "@/lib/serviceConstants";
import { SearchInput, EmptyState, btnPrimary, btnGhost } from "@/components/admin/ui";
import type { ServiceDoc } from "@/client/components/admin/serviceTypes";
import { Package } from "lucide-react";

export default function AdminServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<ServiceDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    try {
      const res = await fetch("/api/admin/services", { credentials: "include" });
      if (res.status === 401 || res.status === 403) {
        if (DEMO_BYPASS_AUTH) {
          setServices([]);
          return;
        }
        router.replace("/login");
        return;
      }
      const data = await res.json();
      if (Array.isArray(data)) setServices(data);
    } catch (e) {
      console.error("Failed to load services", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(
    () =>
      services
        .filter((s) => (showArchived ? s.isArchived : !s.isArchived))
        .filter(
          (s) =>
            s.name.toLowerCase().includes(search.toLowerCase()) ||
            (s.description ?? "").toLowerCase().includes(search.toLowerCase())
        ),
    [services, search, showArchived]
  );

  function priceSummary(s: ServiceDoc) {
    if (s.pricingMethod === "custom_quote") return "Custom quote";
    const amt = s.pricing?.undergraduate?.amount ?? 0;
    const unit = PRICING_METHOD_UNIT[s.pricingMethod];
    const sym = s.currency === "USD" ? "$" : `${s.currency} `;
    return s.pricingMethod === "fixed"
      ? `${sym}${amt.toFixed(2)} fixed`
      : `${sym}${amt.toFixed(2)} / ${unit}`;
  }

  async function reorder(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= filtered.length) return;
    const ids = filtered.map((s) => s._id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    // optimistic reorder in local state
    const reordered = ids.map((id) => filtered.find((s) => s._id === id)!);
    const rest = services.filter((s) => !ids.includes(s._id));
    setServices([...reordered, ...rest]);
    await fetch("/api/admin/services/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ ids }),
    });
    load();
  }

  async function archive(s: ServiceDoc) {
    if (!confirm(`Archive "${s.name}"? It will be hidden from the website. You can restore it later.`))
      return;
    setBusyId(s._id);
    await fetch(`/api/admin/services/${s._id}?confirm=true`, {
      method: "DELETE",
      credentials: "include",
    });
    setBusyId(null);
    load();
  }

  async function restore(s: ServiceDoc) {
    setBusyId(s._id);
    await fetch(`/api/admin/services/${s._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isArchived: false, isActive: true }),
    });
    setBusyId(null);
    load();
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Services &amp; Pricing</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage services, academic-level prices and pricing rules.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/services/currencies" className={btnGhost}>
            <Coins size={16} /> Currencies
          </Link>
          <Link href="/admin/services/new" className={btnPrimary}>
            <Plus size={16} /> Add service
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-md flex-1">
          <SearchInput value={search} onChange={setSearch} placeholder="Search services…" />
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            className="h-4 w-4 accent-ink"
            checked={showArchived}
            onChange={(e) => setShowArchived(e.target.checked)}
          />
          Show archived
        </label>
      </div>

      {loading ? (
        <div className="flex items-center gap-2 p-10 text-sm text-muted-foreground">
          <Loader2 size={16} className="animate-spin" /> Loading services…
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title={showArchived ? "No archived services" : "No services yet"}
          description={
            showArchived
              ? "Archived services will appear here."
              : "Add your first service to start configuring pricing."
          }
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                  {!showArchived && <th className="px-3 py-3 font-semibold">Order</th>}
                  <th className="px-5 py-3 font-semibold">Service</th>
                  <th className="px-5 py-3 font-semibold">Method</th>
                  <th className="px-5 py-3 font-semibold">Price (UG)</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((s, i) => (
                  <tr key={s._id} className="transition-colors hover:bg-secondary/40">
                    {!showArchived && (
                      <td className="px-3 py-4">
                        <div className="flex flex-col">
                          <button
                            onClick={() => reorder(i, -1)}
                            disabled={i === 0}
                            className="text-muted-foreground hover:text-ink disabled:opacity-30"
                            aria-label="Move up"
                          >
                            <ChevronUp size={16} />
                          </button>
                          <button
                            onClick={() => reorder(i, 1)}
                            disabled={i === filtered.length - 1}
                            className="text-muted-foreground hover:text-ink disabled:opacity-30"
                            aria-label="Move down"
                          >
                            <ChevronDown size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                    <td className="px-5 py-4">
                      <Link href={`/admin/services/${s._id}`} className="font-semibold text-ink hover:underline">
                        {s.name}
                      </Link>
                      <p className="mt-0.5 line-clamp-1 max-w-sm text-xs text-muted-foreground">
                        /{s.slug}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {PRICING_METHOD_LABELS[s.pricingMethod]}
                    </td>
                    <td className="px-5 py-4 font-medium tabular-nums text-ink">{priceSummary(s)}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1">
                        <StatusPill ok={s.isActive} on="Active" off="Inactive" />
                        {s.isVisibleOnSite ? (
                          <StatusPill ok on="Visible" off="Hidden" />
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-200">
                            <EyeOff size={11} /> Hidden
                          </span>
                        )}
                        {s.isArchived && (
                          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
                            Archived
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/services/${s._id}`}
                          className="rounded-md p-2 text-ink transition-colors hover:bg-secondary"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </Link>
                        {s.isArchived ? (
                          <button
                            onClick={() => restore(s)}
                            disabled={busyId === s._id}
                            className="rounded-md p-2 text-emerald-600 transition-colors hover:bg-emerald-50"
                            title="Restore"
                          >
                            <ArchiveRestore size={16} />
                          </button>
                        ) : (
                          <button
                            onClick={() => archive(s)}
                            disabled={busyId === s._id}
                            className="rounded-md p-2 text-amber-600 transition-colors hover:bg-amber-50"
                            title="Archive"
                          >
                            <Archive size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusPill({ ok, on, off }: { ok: boolean; on: string; off: string }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${
        ok
          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
          : "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      {ok ? on : off}
    </span>
  );
}
