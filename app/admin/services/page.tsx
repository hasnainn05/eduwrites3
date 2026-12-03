"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  Search,
  FileText,
  ArchiveRestore,
  Layers,
  X,
  Check,
  Loader2,
} from "lucide-react";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { PRICING_METHOD_LABELS, PRICING_METHOD_UNIT } from "@/lib/serviceConstants";
import type { ServiceDoc, CategoryRef } from "@/client/components/admin/serviceTypes";

interface Category extends CategoryRef {
  description?: string;
  isActive?: boolean;
}

const ICON_TINTS = [
  "bg-blue-50 text-blue-600",
  "bg-emerald-50 text-emerald-600",
  "bg-amber-50 text-amber-600",
  "bg-violet-50 text-violet-600",
  "bg-rose-50 text-rose-600",
  "bg-cyan-50 text-cyan-600",
];

const btnBlue =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3246e8] disabled:opacity-60";
const btnOutline =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50";

export default function AdminServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<ServiceDoc[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"services" | "category">("services");
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [catModal, setCatModal] = useState<Category | "new" | null>(null);

  async function load() {
    try {
      const [sRes, cRes] = await Promise.all([
        fetch("/api/admin/services", { credentials: "include" }),
        fetch("/api/admin/categories", { credentials: "include" }),
      ]);
      if (sRes.status === 401 || sRes.status === 403) {
        if (DEMO_BYPASS_AUTH) {
          setServices([]);
          setCategories([]);
          return;
        }
        router.replace("/login");
        return;
      }
      const s = await sRes.json();
      if (Array.isArray(s)) setServices(s);
      if (cRes.ok) {
        const c = await cRes.json();
        if (Array.isArray(c)) setCategories(c);
      }
    } catch (e) {
      console.error("Failed to load", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible = useMemo(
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

  // Group services by category name.
  const grouped = useMemo(() => {
    const map = new Map<string, ServiceDoc[]>();
    for (const s of visible) {
      const name =
        typeof s.category === "object" && s.category ? s.category.name : "Uncategorised";
      if (!map.has(name)) map.set(name, []);
      map.get(name)!.push(s);
    }
    return Array.from(map.entries());
  }, [visible]);

  function priceSummary(s: ServiceDoc) {
    if (s.pricingMethod === "custom_quote") return "Custom quote";
    const amt = s.pricing?.undergraduate?.amount ?? 0;
    const unit = PRICING_METHOD_UNIT[s.pricingMethod];
    return s.pricingMethod === "fixed" ? `$${amt.toFixed(2)} USD` : `$${amt.toFixed(2)} USD`;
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

  async function deleteCategory(c: Category) {
    if (!confirm(`Delete category "${c.name}"?`)) return;
    const res = await fetch(`/api/admin/categories/${c._id}?confirm=true`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      alert(d.message || "Failed to delete category.");
      return;
    }
    load();
  }

  const serviceCount = services.filter((s) => !s.isArchived).length;

  return (
    <div className="space-y-5 p-4 sm:p-6">
      {/* Top controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-bold text-slate-800">Services</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name"
              className="w-48 rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#3d5afe] focus:outline-none focus:ring-2 focus:ring-[#3d5afe]/15 sm:w-56"
            />
          </div>
          <button
            onClick={() => {
              setLoading(true);
              load();
            }}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50"
            aria-label="Refresh"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
          <Link href="/admin/services/new" className={btnBlue}>
            <Plus size={16} /> New Service
          </Link>
          <button onClick={() => setCatModal("new")} className={btnBlue}>
            <Layers size={16} /> Add category
          </button>
        </div>
      </div>

      {/* Card surface */}
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6">
        {/* Tabs */}
        <div className="mb-5 flex items-center gap-6 border-b border-slate-100">
          <TabButton active={tab === "services"} onClick={() => setTab("services")} label="Services" count={serviceCount} />
          <TabButton active={tab === "category"} onClick={() => setTab("category")} label="Category" count={categories.length} />
          {tab === "services" && (
            <label className="ml-auto flex items-center gap-2 pb-3 text-xs text-slate-500">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 accent-[#3d5afe]"
                checked={showArchived}
                onChange={(e) => setShowArchived(e.target.checked)}
              />
              Archived
            </label>
          )}
        </div>

        {loading ? (
          <div className="flex items-center gap-2 py-16 text-sm text-slate-400">
            <Loader2 size={16} className="animate-spin" /> Loading…
          </div>
        ) : tab === "services" ? (
          grouped.length === 0 ? (
            <Empty
              title={showArchived ? "No archived services" : "No services yet"}
              hint={showArchived ? undefined : "Add your first service to get started."}
            />
          ) : (
            <div className="space-y-7">
              {grouped.map(([catName, items]) => (
                <div key={catName}>
                  <h3 className="mb-3 text-sm font-bold text-slate-700">{catName}</h3>
                  <div className="space-y-3">
                    {items.map((s, i) => (
                      <ServiceRow
                        key={s._id}
                        s={s}
                        tint={ICON_TINTS[i % ICON_TINTS.length]}
                        price={priceSummary(s)}
                        method={PRICING_METHOD_LABELS[s.pricingMethod]}
                        busy={busyId === s._id}
                        onArchive={() => archive(s)}
                        onRestore={() => restore(s)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <CategoryTab
            categories={categories}
            services={services}
            onAdd={() => setCatModal("new")}
            onEdit={(c) => setCatModal(c)}
            onDelete={deleteCategory}
          />
        )}
      </div>

      {catModal && (
        <CategoryModal
          initial={catModal === "new" ? null : catModal}
          onClose={() => setCatModal(null)}
          onSaved={() => {
            setCatModal(null);
            load();
          }}
        />
      )}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 border-b-2 pb-3 text-sm font-semibold transition-colors ${
        active ? "border-[#3d5afe] text-[#3d5afe]" : "border-transparent text-slate-400 hover:text-slate-700"
      }`}
    >
      {label}
      <span className={`text-xs font-bold ${active ? "text-[#3d5afe]" : "text-slate-300"}`}>
        {String(count).padStart(2, "0")}
      </span>
    </button>
  );
}

function ServiceRow({
  s,
  tint,
  price,
  method,
  busy,
  onArchive,
  onRestore,
}: {
  s: ServiceDoc;
  tint: string;
  price: string;
  method: string;
  busy: boolean;
  onArchive: () => void;
  onRestore: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-100 p-3.5 transition-colors hover:border-slate-200 hover:bg-slate-50/60 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${tint}`}>
          <FileText size={18} />
        </span>
        <div className="min-w-0">
          <Link href={`/admin/services/${s._id}`} className="font-semibold text-slate-800 hover:text-[#3d5afe]">
            {s.name}
          </Link>
          <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-slate-400">
            {s.description || `/${s.slug}`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6 sm:gap-8">
        <div className="min-w-[72px] border-l border-slate-100 pl-4 sm:pl-6">
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Price</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-700">{price}</p>
        </div>
        <div className="min-w-[90px] border-l border-slate-100 pl-4 sm:pl-6">
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Method</p>
          <p className="mt-0.5 text-sm font-semibold text-slate-700">{method}</p>
        </div>

        <div className="ml-auto flex items-center gap-1">
          {!s.isVisibleOnSite && !s.isArchived && (
            <span className="mr-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
              Hidden
            </span>
          )}
          <Link
            href={`/admin/services/${s._id}`}
            className="rounded-md p-2 text-slate-400 transition-colors hover:bg-[#eceeff] hover:text-[#3d5afe]"
            title="Edit"
          >
            <Pencil size={16} />
          </Link>
          {s.isArchived ? (
            <button
              onClick={onRestore}
              disabled={busy}
              className="rounded-md p-2 text-emerald-500 transition-colors hover:bg-emerald-50"
              title="Restore"
            >
              <ArchiveRestore size={16} />
            </button>
          ) : (
            <button
              onClick={onArchive}
              disabled={busy}
              className="rounded-md p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
              title="Archive"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function CategoryTab({
  categories,
  services,
  onAdd,
  onEdit,
  onDelete,
}: {
  categories: Category[];
  services: ServiceDoc[];
  onAdd: () => void;
  onEdit: (c: Category) => void;
  onDelete: (c: Category) => void;
}) {
  const countFor = (id: string) =>
    services.filter((s) => (typeof s.category === "object" ? s.category?._id : s.category) === id && !s.isArchived)
      .length;

  if (categories.length === 0) {
    return <Empty title="No categories" hint="Group your services by creating a category." />;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {categories.map((c) => (
        <div
          key={c._id}
          className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-4 transition-colors hover:border-slate-200 hover:bg-slate-50/60"
        >
          <div className="min-w-0">
            <p className="font-semibold text-slate-800">{c.name}</p>
            <p className="mt-0.5 text-xs text-slate-400">
              {countFor(c._id)} service{countFor(c._id) === 1 ? "" : "s"}
              {c.description ? ` · ${c.description}` : ""}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => onEdit(c)}
              className="rounded-md p-2 text-slate-400 transition-colors hover:bg-[#eceeff] hover:text-[#3d5afe]"
              title="Edit"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => onDelete(c)}
              className="rounded-md p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
      <button
        onClick={onAdd}
        className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 p-4 text-sm font-semibold text-slate-400 transition-colors hover:border-[#3d5afe] hover:text-[#3d5afe]"
      >
        <Plus size={16} /> Add category
      </button>
    </div>
  );
}

function CategoryModal({
  initial,
  onClose,
  onSaved,
}: {
  initial: Category | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setError(null);
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    setSaving(true);
    try {
      const res = initial
        ? await fetch(`/api/admin/categories/${initial._id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ name, description }),
          })
        : await fetch("/api/admin/categories", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ name, description }),
          });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.message || "Failed to save category.");
      }
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">
            {initial ? "Edit category" : "Add category"}
          </h3>
          <button onClick={onClose} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100">
            <X size={18} />
          </button>
        </div>
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Academic Writing"
              className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#3d5afe] focus:outline-none focus:ring-2 focus:ring-[#3d5afe]/15"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Optional"
              className="w-full resize-y rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#3d5afe] focus:outline-none focus:ring-2 focus:ring-[#3d5afe]/15"
            />
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={onClose} className={`${btnOutline} flex-1`}>
            Cancel
          </button>
          <button onClick={save} disabled={saving} className={`${btnBlue} flex-1`}>
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
            {initial ? "Save" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <FileText size={22} />
      </span>
      <p className="font-semibold text-slate-700">{title}</p>
      {hint && <p className="mt-1 text-sm text-slate-400">{hint}</p>}
    </div>
  );
}
