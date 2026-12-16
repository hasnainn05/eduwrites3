"use client";

import MarketChoices from "@/components/admin/MarketChoices";
import { marketOf, newByCountry, routeCountry } from "@/lib/leadMarkets";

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

type Filter = "all" | "due" | "uncontacted" | LeadStatus;

function notContacted(lead: Lead) {
  return !lead.lastContactAt && !lead.orderId &&
    (lead.status === "new" || lead.status === "interested" || lead.status === "follow_up");
}


function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/_/g, " ").toLowerCase().trim();
}

function describeLead(lead: Lead) {
  const answer = (pattern: RegExp) =>
    lead.answers.find(({ q }) => pattern.test(normalize(q)))?.a.trim() || "";
  const platform = normalize(lead.platform);
  const channel = ["ig", "instagram"].includes(platform) ? "Instagram"
    : ["fb", "facebook"].includes(platform) ? "Facebook"
    : lead.platform.trim() || (lead.source === "manual" ? "Manual" : "Unknown");
  const service = lead.deal?.service || answer(/\b(service[s]?|type de travail|type of work)\b/);
  const level = lead.deal?.level || answer(/\b(niveau|academic level|education level|level of study)\b|^level$/);
  const market = marketOf(lead);
  const country = market.country || "Unassigned";
  const language = market.language || "Unassigned";
  const search = normalize([country, language, lead.name, lead.email, lead.phone, lead.campaign, lead.adName,
    lead.deal?.owner, lead.deal?.country, lead.formName, channel, service, level].join(" "));
  return { ...lead, countryVia:routeCountry(lead).via, country, language, channel, service, level, search };
}

const facets = [
  ["country", "Countries"], ["language", "Languages"],
  ["channel", "Channels"],
  ["campaign", "Campaigns"],
  ["service", "Services"],
  ["level", "Academic levels"],
] as const;
const emptyFilters = { country:"", language:"", channel: "", campaign: "", service: "", level: "" };

function selectLeads(rows: ReturnType<typeof describeLead>[], filters: typeof emptyFilters, query: string) {
  const term = normalize(query);
  return rows.filter(row => row.search.includes(term) &&
    facets.every(([key]) => !filters[key] || row[key] === filters[key]));
}

/** Add a lead by hand (someone who messaged on WhatsApp, Instagram…). */
function AddLead({ onClose, onAdded }: { onClose: () => void; onAdded: (l: Lead) => void }) {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", phone: "", campaign: "", country:"", language:"", note: "" });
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
        list={k==="country"?"crm-countries":k==="language"?"crm-languages":undefined}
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
      <div className="max-h-[90vh] overflow-y-auto w-full max-w-md rounded-xl bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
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
          <MarketChoices/>
          <div className="grid grid-cols-2 gap-3">{field("country","Country","Canada")}{field("language","Language","French")}</div>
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
  const [group,setGroup]=useState<"country"|"language">("country");
  const [restored,setRestored]=useState(false);
  const [filters, setFilters] = useState(emptyFilters);
  const [board, setBoard] = useState(false);
  const [moving, setMoving] = useState("");
  const move = async (id:string, status:LeadStatus) => {
    if (moving) return;
    setMoving(id);
    try {
      const next = await leadApi("/api/admin/leads/"+id, {method:"PATCH",body:JSON.stringify({status})});
      setLeads(rows => rows.map(row => row._id === id ? next : row));
    } catch { toast.error("Could not update status. Please retry."); }
    finally { setMoving(""); }
  };
  const [adding, setAdding] = useState(false);

  // Reload whenever something changes (live refresh).
  const activity = useAdminActivity();
  useEffect(() => {
    leadApi<Lead[]>("/api/admin/leads")
      .then(setLeads)
      .catch(() => toast.error("Couldn't load leads. Please refresh."))
      .finally(() => setLoading(false));
  }, [activity]);

  const rows = useMemo(() => leads.map(describeLead), [leads]);
  useEffect(()=>{
    try {
      const saved=JSON.parse(localStorage.getItem("crm-market-v1") || "{}");
      if(saved.onlyNew===true) setFilter("new");
      if(saved.group==="language") setGroup("language");
      if(typeof saved.country==="string" && typeof saved.language==="string")
        setFilters(prev=>({...prev,country:saved.country,language:saved.language}));
    } catch {}
    setRestored(true);
  },[]);
  useEffect(()=>{
    if(restored) try {
      localStorage.setItem("crm-market-v1",JSON.stringify({group,onlyNew:filter==="new",country:filters.country,language:filters.language}));
    } catch {}
  },[restored,filter,group,filters.country,filters.language]);
  const options = useMemo(() => facets.map(([key, label]) => ({
    key, label,
    values: [...new Set(rows.map(row => row[key]).filter(Boolean))].sort((a,b) => a.localeCompare(b)),
  })), [rows]);
  const queues=useMemo(()=>newByCountry(rows),[rows]);
  const totals = useMemo(() => {
    const result = new Map<string,number>();
    for (const row of rows) result.set(row.country,(result.get(row.country) ?? 0)+1);
    return result;
  },[rows]);
  function openQueue(country:string, stage:Filter="all") {
    setFilters({...emptyFilters,country});
    setFilter(stage);
    setGroup("country");
    setQuery("");
    setBoard(false);
  }
  const selected = useMemo(() => selectLeads(rows, filters, query), [rows, filters, query]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: selected.length, due: selected.filter((l) => followUpDue(l)).length };
    c.uncontacted = selected.filter(notContacted).length;
    for (const s of LEAD_STATUSES) c[s] = selected.filter((l) => l.status === s).length;
    return c;
  }, [selected]);

  const visible = useMemo(() => {
    return selected
      .filter((l) => (filter === "all" ? true : filter === "due" ? followUpDue(l) : filter === "uncontacted" ? notContacted(l) : l.status === filter))
      .sort((a, b) =>
        filter === "due"
          ? (a.followUpAt ?? "").localeCompare(b.followUpAt ?? "")
          : b.leadAt.localeCompare(a.leadAt),
      );
  }, [selected, filter]);

  const groups=useMemo(()=>{
    const buckets=new Map<string,typeof visible>();
    for(const row of visible){
      const name=row[group];
      if(!buckets.has(name)) buckets.set(name,[]);
      buckets.get(name)!.push(row);
    }
    return [...buckets.entries()].sort(([a],[b])=>a==="Unassigned"?1:b==="Unassigned"?-1:a.localeCompare(b));
  },[visible,group]);

  // Conversion per campaign (leads that placed an order).
  const byCampaign = useMemo(() => {
    const m = new Map<string, { leads: number; ordered: number }>();
    for (const l of selected) {
      const k = l.campaign || "(no campaign)";
      const v = m.get(k) ?? { leads: 0, ordered: 0 };
      v.leads++;
      if (l.status === "ordered") v.ordered++;
      m.set(k, v);
    }
    return [...m.entries()].sort((a, b) => b[1].leads - a[1].leads);
  }, [selected]);

  const payments = useMemo(() => {
    const seen = new Set<string>();
    const totals = new Map<string, Map<string, number>>();
    for (const l of selected) {
      if (!l.orderId || !l.paidCurrency || !l.paid || seen.has(l.orderId)) continue;
      seen.add(l.orderId);
      const key = l.campaign || "(no campaign)";
      const bucket = totals.get(key) ?? new Map<string, number>();
      bucket.set(l.paidCurrency,(bucket.get(l.paidCurrency) || 0) + l.paid);
      totals.set(key,bucket);
    }
    return totals;
  }, [selected]);

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...LEAD_STATUSES.map((s) => ({ id: s as Filter, label: LEAD_STATUS_META[s].label })),
  ];

  tabs.splice(3, 0, {id:"uncontacted",label:"Not contacted"});

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Lead dashboard</h1>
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

      {!loading && <Panel className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-ink">Leads by country</h2>
          <button onClick={()=>openQueue("","new")} className="text-sm font-semibold text-indigo-700">All new leads · {queues.reduce((n,[,count])=>n+count,0)}</button>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
          {!queues.length && <p className="col-span-full text-sm text-muted-foreground">Country cards will appear with your first leads.</p>}
          {queues.map(([name,count])=>{
            const active=filters.country===name;
            return <button key={name} aria-pressed={active} onClick={()=>openQueue(name)}
              className={cn("rounded-xl border px-4 py-3 text-left transition hover:border-indigo-500",
                active?"border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600":"border-border bg-white")}>
              <span className="block break-words text-sm font-semibold text-ink">{name}</span>
              <span className="mt-1 flex items-baseline gap-2 text-indigo-700">
                <strong className="text-2xl tabular-nums">{totals.get(name)}</strong>
                <span className="text-xs font-medium">total · {count} new</span>
              </span>
            </button>;
          })}
        </div>
        <p className="text-xs text-muted-foreground">Select a country to see all its leads across every stage. This clears other filters.</p>
        <details className="text-sm text-muted-foreground">
          <summary className="cursor-pointer font-medium text-ink">How countries are assigned</summary>
          <p className="mt-2">A saved profile country takes priority, followed by the form answer or CSV default. For single-country ads, put the two-letter country code in brackets in the campaign or form name, such as [CA] or [DE]. You can also start the name with the country, as in Canada Leads.</p>
          <p className="mt-1">These tags describe the ad market. For mixed campaigns, collect country on the form. Missing or conflicting labels go to Unassigned. Open a profile to correct its country.</p>
        </details>
      </Panel>}
      <Panel className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-ink">{filters.country || "All countries"} · Lead status</h2>
          {filters.country && <button className="text-sm font-semibold text-indigo-700" onClick={()=>openQueue("")}>All countries</button>}
        </div>
        <div className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <button
              key={t.id} aria-pressed={filter===t.id}
              onClick={() => setFilter(t.id)}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition-colors",
                filter === t.id ? "bg-indigo-100 text-indigo-900" : "bg-secondary text-slate-600 hover:bg-indigo-50",
              )}
            >
              {t.label} <span className="ml-1 text-xs font-medium text-slate-600 tabular-nums">{counts[t.id] ?? 0}</span>
            </button>
          ))}
          {filter === "due" && (
            <span className="-mb-px whitespace-nowrap border-b-2 border-amber-500 px-3 py-2 text-sm font-semibold text-amber-800">
              Follow-ups due <span className="ml-1 text-xs">{counts.due}</span>
            </span>
          )}
        </div>
        {filter==="uncontacted" && <p className="text-xs text-muted-foreground">Open leads without recorded outreach. This can include new leads. Leads marked Contacted are excluded.</p>}
      </Panel>
      <Panel className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-ink">Country & language</h2>
          <div className="flex rounded-lg bg-secondary p-1">
            {(["country","language"] as const).map(k=><button key={k} aria-pressed={group===k}
              className={cn("rounded-md px-3 py-2 text-sm font-semibold",group===k?"bg-white text-indigo-700 shadow-sm":"text-muted-foreground")}
              onClick={()=>{setGroup(k);setBoard(false);}}>By {k}</button>)}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {options.slice(0,2).map(({key,label,values})=><label key={key} className="text-sm font-medium text-ink">
            {label}
            <select className={cn(adminInput,"select-chevron mt-1")} value={filters[key]}
              onChange={e=>{setFilters({...filters,[key]:e.target.value});setFilter("all");}}>
              <option value="">All {label.toLowerCase()}</option>
              {filters[key] && !values.includes(filters[key]) && <option value={filters[key]}>{filters[key]} (0)</option>}
              {values.map(v=><option key={v} value={v}>{v}</option>)}
            </select>
          </label>)}
        </div>
        <p className="text-xs text-muted-foreground">Selections are remembered in this browser. Open a lead to correct its country or language.</p>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <SearchInput value={query} onChange={setQuery} placeholder="Search contacts, ads, forms or services…" />
          </div>
          <button className="text-sm font-semibold text-[#3d5afe]" onClick={() => {
            setQuery("");
            setFilters(emptyFilters);
            setFilter("all");
          }}>Reset all</button>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {options.slice(2).map(({ key, label, values }) => (
            <select key={key} aria-label={label} className={cn(adminInput, "select-chevron min-w-0 truncate")}
              value={filters[key]} onChange={e => setFilters({ ...filters, [key]: e.target.value })}>
              <option value="">All {label.toLowerCase()}</option>
              {values.map(value => <option key={value} value={value}>{value}</option>)}
            </select>
          ))}
        </div>
      </Panel>

      {!loading && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {(["all", "new", "interested", "ordered"] as const).map(key => (
            <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}
              className={cn("rounded-xl border bg-white p-4 text-left transition hover:border-indigo-400",
                filter === key ? "border-indigo-500 ring-1 ring-indigo-500" : "border-border")}>
              <span className="block text-sm font-medium text-muted-foreground">
                {key === "all" ? "Total leads" : LEAD_STATUS_META[key].label}
              </span>
              <strong className="block py-1 text-3xl tabular-nums text-ink">{counts[key]}</strong>
              <span className="text-xs text-muted-foreground">
                {key === "all" ? "Across all statuses" : key === "ordered"
                  ? (counts.all ? (100 * counts.ordered / counts.all).toFixed(1) + "% conversion" : "No leads")
                  : key === "new" ? "Awaiting first contact" : "Ready to follow up"}
              </span>
            </button>
          ))}
        </div>
      )}

      {board && filter!=="all" && <button className="text-sm font-semibold text-indigo-600" onClick={()=>setFilter("all")}>Show all stages</button>}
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-xl text-ink">{filters.country ? filters.country+" · " : ""}Sales pipeline</h2>
        <div className="flex rounded-lg border border-border bg-white p-1">
          {["List","Board"].map((label,i) => (
            <button key={label} aria-pressed={board===!!i} onClick={()=>setBoard(!!i)}
              className={cn("rounded-md px-4 py-1.5 text-sm font-semibold",board===!!i?"bg-slate-900 text-white":"text-slate-600")}>{label}</button>
          ))}
        </div>
      </div>
      {board ? (
        <div className="flex max-w-full snap-x gap-3 overflow-x-auto pb-4" aria-label="Sales pipeline">
          {LEAD_STATUSES.filter(s=>filter==="all" || filter==="due" || filter==="uncontacted" || filter===s).map((s,i)=>{
            const cards=visible.filter(row=>row.status===s);
            return <section key={s} className="w-64 shrink-0 snap-start rounded-xl border border-border bg-secondary/60 p-3">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                <span className={cn("h-2 w-2 rounded-full",({new:"bg-blue-500",contacted:"bg-violet-500",interested:"bg-teal-500",ordered:"bg-green-600",follow_up:"bg-orange-500",not_interested:"bg-rose-500"})[s])}/>
                {LEAD_STATUS_META[s].label}<span className="ml-auto">{cards.length}</span>
              </h3>
              {!cards.length && <p className="py-4 text-center text-xs text-muted-foreground">No leads here</p>}
              {cards.map(l=><article key={l._id} className="mb-3 space-y-2 rounded-lg border border-border bg-white p-3 text-xs text-muted-foreground shadow-sm">
                <div className="flex justify-between"><span>{l.channel}</span><span>{leadDate(l.leadAt)}</span></div>
                <Link className="block truncate text-sm font-semibold text-ink hover:underline" href={"/admin/leads/"+l._id}>{l.name || l.email || l.phone}</Link>
                <p className="font-semibold text-indigo-700">{l.country} · {l.language}</p>
                <p className="break-words">{[l.service,l.level,l.deal?.owner].filter(Boolean).join(" · ")}</p>
                {!!l.deal?.quote && <p className="font-semibold text-ink">{l.deal.currency} {l.deal.quote.toFixed(2)}</p>}
                {l.followUpAt && !["ordered","not_interested"].includes(s) && <p className={followUpDue(l)?"font-semibold text-amber-700":""}>Follow up · {leadDate(l.followUpAt)}</p>}
                <select aria-label={"Stage for "+(l.name||l.email)} className={cn(adminInput,"text-xs")} disabled={!!moving || !!l.orderId}
                  value={s} onChange={e=>move(l._id,e.target.value as LeadStatus)}>
                  {LEAD_STATUSES.map(v=><option key={v} value={v}>{LEAD_STATUS_META[v].label}</option>)}
                </select>
                {l.orderId && <Link className="block text-indigo-600" href={"/admin/orders/"+l.orderId}>Open linked order</Link>}
              </article>)}
            </section>
          })}
        </div>
      ) : (
      <Panel className="overflow-hidden">
        {loading ? (
          <div className="flex h-48 items-center justify-center text-muted-foreground">
            <Loader2 className="animate-spin" />
          </div>
        ) : visible.length === 0 ? (
          <EmptyState
            icon={Users}
            title={filter==="new" && filters.country ? "No new leads · "+filters.country : leads.length ? "No leads here" : "No leads yet"}
            description={
              leads.length
                ? "Try another status or reset all filters."
                : "Import the lead file you downloaded from Meta, or add a lead by hand."
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {groups.map(([name,members])=><li key={name}>
              <div className="flex items-center justify-between gap-2 bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-900">
                <h3>{name} · {members.length}</h3>
                <button onClick={()=>group==="country" ? openQueue(filters.country?"":name) : setFilters({...filters,language:filters.language?"":name})}
                  className="text-xs font-semibold text-indigo-700 hover:underline">{filters[group]?"Show all":"View only"}</button>
              </div>
              <ul className="divide-y divide-border">
            {members.map((l) => {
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
                    <p className="font-semibold text-indigo-700">{l.country} · {l.language}</p>
                    <p className="text-xs text-muted-foreground">{l.countryVia}</p>
                    <p className="truncate">{l.campaign || (l.source === "manual" ? "Added by hand" : "—")}</p>
                    <p className="truncate">{[l.channel, l.adName].filter(Boolean).join(" · ")}</p>
                    <p className="break-words font-medium text-ink">{[l.service, l.level].filter(Boolean).join(" · ")}</p>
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
            </li>)}
          </ul>
        )}
      </Panel>

      )}
      {byCampaign.length > 0 && (
        <Panel className="overflow-hidden">
          <div className="border-b border-border px-5 py-3.5">
            <h2 className="font-semibold text-ink">By campaign</h2>
            <p className="text-xs text-muted-foreground">Paid revenue counts each linked paid order once. Quotes and unpaid orders are excluded.</p>
          </div>
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-2 font-semibold">Campaign</th>
                <th className="px-3 py-2 text-right font-semibold">Leads</th>
                <th className="px-3 py-2 text-right font-semibold">Ordered</th>
                <th className="px-5 py-2 text-right font-semibold">Conversion</th><th className="px-5 text-right">Paid revenue</th>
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
                  <td className="px-5 text-right font-semibold text-emerald-700">{Array.from(payments.get(name) ?? new Map<string,number>()).map(([unit,value])=>unit+" "+value.toFixed(2)).join(" · ") || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </Panel>
      )}

      {adding && <AddLead onClose={() => setAdding(false)} onAdded={(l) => setLeads((cur) => [l, ...cur])} />}
    </div>
  );
}
