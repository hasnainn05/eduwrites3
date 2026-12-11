"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { BellRing, ChevronRight, FileUp, Loader2, Mail, MessageSquareText, Plus, Users, X } from "lucide-react";
import { useAdminActivity } from "@/components/admin/AdminActivity";
import { Badge, EmptyState, Panel, SearchInput, adminInput, adminLabel } from "@/components/admin/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn } from "@/lib/utils";
import {
  LEAD_STATUSES,
  LEAD_STATUS_META,
  followUpDue,
  leadApi,
  leadDate,
  type Lead,
  type LeadStatus,
} from "@/lib/adminLeads";

type Filter = "all" | "due" | LeadStatus;

/** Add a lead by hand (someone who messaged on WhatsApp, Instagram…). */
function AddLead({ onClose, onAdded }: { onClose: () => void; onAdded: (l: Lead) => void }) {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", phone: "", campaign: "", note: "" });
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try {
      const lead = await leadApi("/api/admin/leads", { method: "POST", body: JSON.stringify(f) });
      onAdded(lead);
      toast.success("Lead added");
      onClose();
    } catch (e: any) {
      if (e?.data?.duplicate) {
        toast.info("This person is already a lead. Opening it.");
        router.push(`/admin/leads/${e.data.id}`);
      } else toast.error(e?.message || "Couldn't add the lead");
    }
    setBusy(false);
  };
  const field = (k: keyof typeof f, label: string, placeholder = "", type = "text") => (
    <div>
      <label htmlFor={`al-${k}`} className={adminLabel}>
        {label}
      </label>
      <input
        id={`al-${k}`}
        type={type}
        value={f[k]}
        placeholder={placeholder}
        onChange={(e) => setF({ ...f, [k]: e.target.value })}
        className={adminInput}
      />
    </div>
  );
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 sm:items-center" onClick={onClose}>
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-ink">Add a lead</h2>
          <button onClick={onClose} aria-label="Close" className="rounded p-1 text-muted-foreground hover:bg-secondary">
            <X size={18} />
          </button>
        </div>
        <div className="mt-4 grid gap-3">
          {field("name", "Name", "e.g. Sara Khan")}
          {field("email", "Email", "sara@example.com", "email")}
          {field("phone", "Phone / WhatsApp", "+44 7…")}
          {field("campaign", "Source or campaign", "e.g. Instagram DM")}
          <div>
            <label htmlFor="al-note" className={adminLabel}>
              Note
            </label>
            <textarea
              id="al-note"
              rows={3}
              value={f.note}
              onChange={(e) => setF({ ...f, note: e.target.value })}
              className={cn(adminInput, "h-auto py-2.5")}
            />
          </div>
        </div>
        <button
          onClick={save}
          disabled={busy || (!f.name.trim() && !f.email.trim() && !f.phone.trim())}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          {busy && <Loader2 size={15} className="animate-spin" />} Add lead
        </button>
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [campaign, setCampaign] = useState("");
  const [adding, setAdding] = useState(false);

  // Reload whenever something changes (live refresh).
  const activity = useAdminActivity();
  useEffect(() => {
    leadApi<Lead[]>("/api/admin/leads")
      .then(setLeads)
      .catch(() => toast.error("Couldn't load leads. Please refresh."))
      .finally(() => setLoading(false));
  }, [activity]);

  const campaigns = useMemo(
    () => [...new Set(leads.map((l) => l.campaign).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [leads],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: leads.length, due: leads.filter((l) => followUpDue(l)).length };
    for (const s of LEAD_STATUSES) c[s] = leads.filter((l) => l.status === s).length;
    return c;
  }, [leads]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads
      .filter((l) => (filter === "all" ? true : filter === "due" ? followUpDue(l) : l.status === filter))
      .filter((l) => !campaign || l.campaign === campaign)
      .filter((l) => !q || [l.name, l.email, l.phone, l.campaign, l.adName].some((v) => v.toLowerCase().includes(q)))
      .sort((a, b) =>
        filter === "due"
          ? (a.followUpAt ?? "").localeCompare(b.followUpAt ?? "")
          : b.leadAt.localeCompare(a.leadAt),
      );
  }, [leads, filter, query, campaign]);

  // Conversion per campaign (leads that placed an order).
  const byCampaign = useMemo(() => {
    const m = new Map<string, { leads: number; ordered: number }>();
    for (const l of leads) {
      const k = l.campaign || "(no campaign)";
      const v = m.get(k) ?? { leads: 0, ordered: 0 };
      v.leads++;
      if (l.status === "ordered") v.ordered++;
      m.set(k, v);
    }
    return [...m.entries()].sort((a, b) => b[1].leads - a[1].leads);
  }, [leads]);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...LEAD_STATUSES.map((s) => ({ id: s as Filter, label: LEAD_STATUS_META[s].label })),
  ];

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Leads</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            People from your ads and messages. Contact them, keep notes, and set follow-ups until they order.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/leads/templates"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
          >
            <MessageSquareText size={15} /> Templates
          </Link>
          <button
            onClick={() => setAdding(true)}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
          >
            <Plus size={15} /> Add lead
          </button>
          <Link
            href="/admin/leads/import"
            className="inline-flex items-center gap-2 rounded-md bg-[#3d5afe] px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8]"
          >
            <FileUp size={15} /> Import leads
          </Link>
        </div>
      </div>

      {counts.due > 0 && (
        <button
          onClick={() => setFilter("due")}
          className={cn(
            "flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm ring-1 ring-inset",
            filter === "due" ? "bg-amber-100 ring-amber-300" : "bg-amber-50 ring-amber-200 hover:bg-amber-100",
          )}
        >
          <BellRing size={17} className="text-amber-700" />
          <span className="flex-1 text-amber-900">
            <strong>{counts.due}</strong> follow-up{counts.due === 1 ? "" : "s"} due today or earlier
          </span>
          <ChevronRight size={16} className="text-amber-700" />
        </button>
      )}

      <Panel className="overflow-hidden">
        <div className="flex gap-1 overflow-x-auto border-b border-border px-3 pt-3 [scrollbar-width:none]">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={cn(
                "-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-sm font-semibold transition-colors",
                filter === t.id ? "border-slate-900 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-900",
              )}
            >
              {t.label} <span className="ml-1 text-xs font-medium text-slate-400 tabular-nums">{counts[t.id] ?? 0}</span>
            </button>
          ))}
          {filter === "due" && (
            <span className="-mb-px whitespace-nowrap border-b-2 border-amber-500 px-3 py-2 text-sm font-semibold text-amber-800">
              Follow-ups due <span className="ml-1 text-xs">{counts.due}</span>
            </span>
          )}
        </div>
        <div className="flex flex-col gap-2 border-b border-border p-4 sm:flex-row">
          <div className="min-w-0 flex-1">
            <SearchInput value={query} onChange={setQuery} placeholder="Search name, email, phone, campaign…" />
          </div>
          {campaigns.length > 0 && (
            <select
              aria-label="Campaign"
              value={campaign}
              onChange={(e) => setCampaign(e.target.value)}
              className={cn(adminInput, "select-chevron w-auto py-2.5 sm:max-w-xs")}
            >
              <option value="">All campaigns</option>
              {campaigns.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
        </div>

        {loading ? (
          <div className="flex h-48 items-center justify-center text-muted-foreground">
            <Loader2 className="animate-spin" />
          </div>
        ) : visible.length === 0 ? (
          <EmptyState
            icon={Users}
            title={leads.length ? "No leads here" : "No leads yet"}
            description={
              leads.length
                ? "Try another tab or search."
                : "Import the lead file you downloaded from Meta, or add a lead by hand."
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((l) => {
              const due = followUpDue(l);
              return (
                <li
                  key={l._id}
                  onClick={() => router.push(`/admin/leads/${l._id}`)}
                  className="flex cursor-pointer flex-col gap-2 px-4 py-3.5 hover:bg-secondary/60 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/admin/leads/${l._id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="block truncate font-semibold text-ink hover:text-[#3d5afe]"
                    >
                      {l.name || l.email || l.phone}
                    </Link>
                    <p className="truncate text-xs text-muted-foreground">
                      {[l.email, l.phone].filter(Boolean).join(" · ") || "No contact details"}
                    </p>
                  </div>
                  <div className="min-w-0 text-xs text-muted-foreground sm:w-56">
                    <p className="truncate">{l.campaign || (l.source === "manual" ? "Added by hand" : "—")}</p>
                    <p className="truncate">{l.adName}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:w-48">
                    <Badge tone={LEAD_STATUS_META[l.status].tone}>{LEAD_STATUS_META[l.status].label}</Badge>
                    {l.followUpAt && l.status !== "ordered" && l.status !== "not_interested" && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                          due ? "bg-amber-100 text-amber-800" : "bg-secondary text-muted-foreground",
                        )}
                      >
                        {due ? "Due " : "Follow up "}
                        {leadDate(l.followUpAt)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground sm:w-28 sm:justify-end">
                    {l.phone && <WhatsAppIcon size={15} className="!text-[#25D366]" />}
                    {l.email && <Mail size={15} />}
                    <span className="text-xs tabular-nums">{leadDate(l.leadAt)}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      {byCampaign.length > 0 && (
        <Panel className="overflow-hidden">
          <div className="border-b border-border px-5 py-3.5">
            <h2 className="font-semibold text-ink">By campaign</h2>
            <p className="text-xs text-muted-foreground">How many leads each campaign brought, and how many ordered.</p>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-2 font-semibold">Campaign</th>
                <th className="px-3 py-2 text-right font-semibold">Leads</th>
                <th className="px-3 py-2 text-right font-semibold">Ordered</th>
                <th className="px-5 py-2 text-right font-semibold">Conversion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {byCampaign.map(([name, v]) => (
                <tr key={name}>
                  <td className="max-w-[16rem] truncate px-5 py-2.5 text-ink">{name}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{v.leads}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{v.ordered}</td>
                  <td className="px-5 py-2.5 text-right font-semibold tabular-nums text-ink">
                    {Math.round((v.ordered / v.leads) * 100)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      )}

      {adding && <AddLead onClose={() => setAdding(false)} onAdded={(l) => setLeads((cur) => [l, ...cur])} />}
    </div>
  );
}
