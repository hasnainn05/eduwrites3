"use client";

import MarketChoices from "@/components/admin/MarketChoices";
import { marketOf, countryName, languageName } from "@/lib/leadMarkets";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  BellRing,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Inbox,
  Loader2,
  Mail,
  MessageSquareText,
  Pencil,
  Phone,
  Send,
  StickyNote,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { useAdminActivity } from "@/components/admin/AdminActivity";
import { Badge, EmptyState, Panel, adminInput, adminLabel } from "@/components/admin/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn } from "@/lib/utils";
import {
  LEAD_STATUSES,
  LEAD_STATUS_META,
  fillTemplate,
  followUpDue,
  leadApi,
  leadDate,
  leadDateTime,
  whatsappLink,
  type Lead,
  type LeadStatus,
} from "@/lib/adminLeads";

type Templates = { whatsapp: string; email: { id: string; name: string; subject: string; body: string }[] };

const ACTIVITY_ICON: Record<string, typeof Mail> = {
  created: UserPlus,
  note: StickyNote,
  status: CheckCircle2,
  email: Mail,
  whatsapp: MessageSquareText,
  follow_up: CalendarClock,
  order: ClipboardList,
  edit: Pencil,
};

const dateInput = (iso?: string) => (iso ? iso.slice(0, 10) : "");
const inDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  d.setHours(10, 0, 0, 0);
  return d.toISOString();
};

function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Panel>
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
        <h2 className="font-semibold text-ink">{title}</h2>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </Panel>
  );
}

import type { Deal } from "@/lib/deal";

function Project({lead,busy,save,convert,draft}:{
  lead:Lead; busy:boolean; save:(deal:Deal)=>void; convert:()=>void;
  draft:(mail:{subject:string;body:string})=>void;
}) {
  const answer = (pattern:RegExp)=>lead.answers.find(a=>pattern.test(a.q))?.a || "";
  const initial:Deal = lead.deal ?? {
    ...marketOf(lead), owner:"",
    level:answer(/niveau|academic level/i), service:answer(/service|type de travail/i), kind:"editing",
    words:0, deadline:"", quote:0,currency:"EUR",
  };
  const [form,setForm]=useState(initial);
  const changed=JSON.stringify(form)!==JSON.stringify(lead.deal);
  const french=languageName(form.language)==="French";
  const name=lead.name?.split(" ")[0]||"";
  const price=form.currency+" "+form.quote.toFixed(2);
  const follow=lead.lastContactAt && !lead.orderId && !["ordered","not_interested"].includes(lead.status) &&
    (!lead.repliedAt || lead.repliedAt<lead.lastContactAt) && Date.now()-Date.parse(lead.lastContactAt)>=86400000;
  const field=(k:keyof Deal,label:string,items?:string[],type="text")=><label className="block text-xs font-medium text-ink">{label}
    {items?<select className={cn(adminInput,"mt-1")} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}>
      {items.map(x=><option key={x}>{x}</option>)}</select>:
    <input list={k==="country"?"crm-countries":k==="language"?"crm-languages":undefined} className={cn(adminInput,"mt-1")} type={type} min={type==="number"?0:undefined} step={k==="quote"?"0.01":undefined}
      value={form[k] || ""} onChange={e=>setForm({...form,[k]:type==="number"?Number(e.target.value):e.target.value})}/>}
  </label>;
  const button="rounded-md border border-border px-3 py-2 text-sm font-semibold text-ink disabled:opacity-50";
  return <Card title="Project & quotation">
    <MarketChoices/>
    <form className="space-y-4" onSubmit={e=>{e.preventDefault();save({...form,country:countryName(form.country),language:languageName(form.language)})}}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {field("service","Service")}{field("level","Academic level")}{field("kind","Order type",["editing","writing"])}
        {field("country","Country")}{field("language","Language")}{field("owner","Assigned to")}
        {field("words","Word count",undefined,"number")}{field("deadline","Deadline (UTC)",undefined,"date")}
        {field("currency","Currency",["EUR","USD","GBP"])}{field("quote","Quoted amount",undefined,"number")}
      </div>
      <div className="flex flex-wrap gap-2">
        <button disabled={busy||!changed} className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50">Save project</button>
        {lead.email && <button type="button" className={button} disabled={!form.quote || !form.service || busy}
          onClick={()=>draft(french?{subject:"Votre devis EduWrites",body:"Bonjour "+name+",\n\nVoici notre devis pour "+form.service+" : "+price+". Pouvez-vous confirmer votre délai et les documents à relire ?\n\nEduWrites"}:
          {subject:"Your EduWrites quote",body:"Hi "+name+",\n\nOur quote for "+form.service+" is "+price+". Could you confirm your deadline and the files you would like us to review?\n\nEduWrites"})}>Draft quote · {french?"FR":"EN"}</button>}
        {!lead.orderId && <button type="button" className={button} disabled={busy||changed||lead.status==="not_interested"}
          onClick={()=>{if(window.confirm("Create an unpaid order for "+price+"? Nothing is sent to the student."))convert()}}>Create unpaid order</button>}
      </div>
      {!lead.orderId && <p className="text-xs text-muted-foreground">Save a service, word count, deadline and quote first. The order is created unpaid; nothing is sent to the student.</p>}
      {lead.repliedAt && <p className="text-sm text-teal-700">Latest reply · {leadDate(lead.repliedAt)}</p>}
      {follow && lead.email && <button type="button" className={button} onClick={()=>draft(french?
        {subject:"Votre demande EduWrites",body:"Bonjour "+name+",\n\nAvez-vous des questions concernant votre demande ?\n\nEduWrites"}:
        {subject:"Your EduWrites enquiry",body:"Hi "+name+",\n\nDo you have any questions about your project?\n\nEduWrites"})}>No reply in 24 hours · Draft follow-up ({french?"FR":"EN"})</button>}
    </form>
  </Card>;
}

export default function LeadPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const isSuper = useAdminAccount().account?.role === "super_admin";
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [templates, setTemplates] = useState<Templates | null>(null);
  const [note, setNote] = useState("");
  const [mail, setMail] = useState({ subject: "", body: "" });
  const [editing, setEditing] = useState(false);
  const [edit, setEdit] = useState({ name: "", email: "", phone: "" });
  const composer = useRef<HTMLDivElement>(null);

  const activity = useAdminActivity();
  useEffect(() => {
    leadApi(`/api/admin/leads/${id}`)
      .then(setLead)
      .catch(() => setLead(null))
      .finally(() => setLoading(false));
  }, [id, activity]);
  useEffect(() => {
    leadApi<Templates>("/api/admin/leads/templates").then(setTemplates).catch(() => {});
  }, []);

  const act = async (key: string, url: string, body: unknown, method = "POST", done?: string) => {
    setBusy(key);
    try {
      const updated = await leadApi(url, { method, body: JSON.stringify(body) });
      setLead(updated);
      if (done) toast.success(done);
      return true;
    } catch (e: any) {
      toast.error(e?.message || "Something went wrong");
      return false;
    } finally {
      setBusy(null);
    }
  };

  if (loading)
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  if (!lead)
    return (
      <div className="p-6">
        <Panel>
          <EmptyState
            icon={Users}
            title="Lead not found"
            description="It may have been deleted."
            action={
              <Link href="/admin/leads" className="text-sm font-semibold text-[#3d5afe] hover:underline">
                Back to leads
              </Link>
            }
          />
        </Panel>
      </div>
    );

  const setStatus = (s: LeadStatus) => act("status", `/api/admin/leads/${id}`, { status: s }, "PATCH", `Status: ${LEAD_STATUS_META[s].label}`);
  const setFollowUp = (iso: string | null) =>
    act("follow", `/api/admin/leads/${id}`, { followUpAt: iso }, "PATCH", iso ? `Follow-up set for ${leadDate(iso)}` : "Follow-up cleared");

  const openWhatsApp = async () => {
    const link = whatsappLink(lead.phone, fillTemplate(templates?.whatsapp ?? "Hi {first_name}, this is EduWrites.", lead));
    if (!link) return;
    window.open(link, "_blank", "noopener");
    await act("wa", `/api/admin/leads/${id}/activity`, { type: "whatsapp", text: "WhatsApp chat opened" });
  };

  const applyTemplate = (tid: string) => {
    const t = templates?.email.find((x) => x.id === tid);
    if (t) setMail({ subject: fillTemplate(t.subject, lead), body: fillTemplate(t.body, lead) });
  };

  const sendEmail = async () => {
    if (await act("mail", `/api/admin/leads/${id}/email`, mail, "POST", "Email sent")) setMail({ subject: "", body: "" });
  };

  const addNote = async () => {
    if (await act("note", `/api/admin/leads/${id}/activity`, { type: "note", text: note }, "POST", "Note added")) setNote("");
  };

  const saveEdit = async () => {
    if (await act("edit", `/api/admin/leads/${id}`, edit, "PATCH", "Saved")) setEditing(false);
  };

  const remove = async () => {
    if (!window.confirm(`Delete the lead ${lead.name || lead.email || lead.phone}? Its notes and history are deleted too.`)) return;
    try {
      await leadApi(`/api/admin/leads/${id}`, { method: "DELETE" });
      toast.success("Lead deleted");
      router.push("/admin/leads");
    } catch (e: any) {
      toast.error(e?.message || "Couldn't delete the lead");
    }
  };

  const due = followUpDue(lead);
  const open = lead.status !== "ordered" && lead.status !== "not_interested";

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <Link href="/admin/leads" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink">
        <ArrowLeft size={15} /> Leads
      </Link>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{lead.name || lead.email || lead.phone}</h1>
            <Badge tone={LEAD_STATUS_META[lead.status].tone}>{LEAD_STATUS_META[lead.status].label}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {lead.source === "manual" ? "Added by hand" : "From a lead file"} · {leadDate(lead.leadAt)}
            {lead.campaign ? ` · ${lead.campaign}` : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {lead.phone && (
            <button
              onClick={openWhatsApp}
              disabled={busy !== null}
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1fb857] disabled:opacity-60"
            >
              <WhatsAppIcon size={16} className="!text-white" /> WhatsApp
            </button>
          )}
          {lead.email && (
            <button
              onClick={() => composer.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
            >
              <Mail size={15} /> Email
            </button>
          )}
          {lead.email && (
            <Link
              href={`/admin/inbox?c=${encodeURIComponent(lead.email)}`}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
            >
              <Inbox size={15} /> Emails
            </Link>
          )}
          {lead.phone && (
            <a
              href={`tel:${lead.phone}`}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
            >
              <Phone size={15} /> Call
            </a>
          )}
          {isSuper && (
            <button
              onClick={remove}
              className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              <Trash2 size={15} /> Delete
            </button>
          )}
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          {/* Status */}
          <Card title="Status">
            <div className="flex flex-wrap gap-2">
              {LEAD_STATUSES.map((s) => (
                <button
                  key={s}
                  disabled={busy !== null || lead.status === s}
                  onClick={() => setStatus(s)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
                    lead.status === s ? "border-slate-900 bg-slate-900 text-white" : "border-border bg-white text-ink hover:bg-secondary",
                  )}
                >
                  {LEAD_STATUS_META[s].label}
                </button>
              ))}
            </div>
            {lead.orderId && (
              <Link
                href={`/admin/orders/${lead.orderId}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3d5afe] hover:underline"
              >
                <ClipboardList size={15} /> View their order #{lead.orderId.slice(-6).toUpperCase()}
              </Link>
            )}
          </Card>

          <Project key={lead._id+JSON.stringify(lead.deal)} lead={lead} busy={busy!==null}
            save={deal=>void act("project","/api/admin/leads/"+id,{deal},"PATCH","Project saved")}
            convert={()=>void act("convert","/api/admin/leads/"+id+"/convert",{},"POST","Unpaid order linked")}
            draft={draft=>{
              if ((mail.body || mail.subject) && !window.confirm("Replace the current email draft?")) return;
              setMail(draft);
              composer.current?.scrollIntoView({behavior:"smooth",block:"center"});
            }}/>
          {/* Email */}
          {lead.email && (
            <div ref={composer}>
              <Card
                title="Send an email"
                action={
                  templates && templates.email.length > 0 ? (
                    <select
                      aria-label="Use a template"
                      defaultValue=""
                      onChange={(e) => {
                        applyTemplate(e.target.value);
                        e.target.value = "";
                      }}
                      className={cn(adminInput, "select-chevron w-auto py-1.5 text-xs")}
                    >
                      <option value="" disabled>
                        Use a template…
                      </option>
                      {templates.email.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  ) : undefined
                }
              >
                <p className="mb-3 text-xs text-muted-foreground">
                  To <strong className="text-ink">{lead.email}</strong>, from info@eduwrites.com. Replies appear in the
                  Inbox.
                </p>
                <input
                  aria-label="Subject"
                  value={mail.subject}
                  onChange={(e) => setMail({ ...mail, subject: e.target.value })}
                  placeholder="Subject"
                  className={adminInput}
                />
                <textarea
                  aria-label="Message"
                  rows={7}
                  value={mail.body}
                  onChange={(e) => setMail({ ...mail, body: e.target.value })}
                  placeholder="Write your message…"
                  className={cn(adminInput, "mt-2 h-auto resize-y py-2.5 leading-relaxed")}
                />
                <div className="mt-3 flex justify-end">
                  <button
                    onClick={sendEmail}
                    disabled={busy !== null || !mail.subject.trim() || !mail.body.trim()}
                    className="inline-flex items-center gap-2 rounded-md bg-[#3d5afe] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8] disabled:opacity-50"
                  >
                    {busy === "mail" ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />} Send email
                  </button>
                </div>
              </Card>
            </div>
          )}

          {/* Notes + timeline */}
          <Card title="Notes and history">
            <textarea
              aria-label="New note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Called, wants a 40-page dissertation in March, budget around $300"
              className={cn(adminInput, "h-auto resize-y py-2.5")}
            />
            <div className="mt-2 flex justify-end">
              <button
                onClick={addNote}
                disabled={busy !== null || !note.trim()}
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {busy === "note" ? <Loader2 size={14} className="animate-spin" /> : <StickyNote size={14} />} Add note
              </button>
            </div>
            <ol className="mt-5 space-y-4">
              {(lead.activities ?? []).map((a) => {
                const Icon = ACTIVITY_ICON[a.type] ?? StickyNote;
                return (
                  <li key={a._id} className="flex gap-3">
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                        a.type === "note" ? "bg-amber-50 text-amber-700" : a.type === "order" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600",
                      )}
                    >
                      <Icon size={14} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="whitespace-pre-wrap break-words text-sm text-ink">{a.text}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {leadDateTime(a.createdAt)}
                        {a.by ? ` · ${a.by}` : ""}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Card>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24">
          {/* Follow-up */}
          <Panel className={cn("p-5", due && "ring-2 ring-amber-300")}>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <BellRing size={13} /> Next follow-up
            </p>
            {lead.followUpAt && open ? (
              <p className={cn("mt-1 font-serif text-xl font-medium", due ? "text-amber-700" : "text-ink")}>
                {leadDate(lead.followUpAt)} {due && <span className="text-sm font-sans font-semibold">· due</span>}
              </p>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">{open ? "No follow-up set." : "Closed lead."}</p>
            )}
            {open && (
              <>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    ["Tomorrow", 1],
                    ["In 3 days", 3],
                    ["In a week", 7],
                  ].map(([label, n]) => (
                    <button
                      key={label}
                      disabled={busy !== null}
                      onClick={() => setFollowUp(inDays(n as number))}
                      className="rounded-md border border-border px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-secondary"
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex gap-2">
                  <input
                    type="date"
                    aria-label="Follow-up date"
                    value={dateInput(lead.followUpAt)}
                    onChange={(e) => e.target.value && setFollowUp(new Date(`${e.target.value}T10:00`).toISOString())}
                    className={cn(adminInput, "py-2")}
                  />
                  {lead.followUpAt && (
                    <button
                      onClick={() => setFollowUp(null)}
                      disabled={busy !== null}
                      className="shrink-0 rounded-md border border-border px-3 text-xs font-semibold text-muted-foreground hover:bg-secondary"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </>
            )}
          </Panel>

          {/* Contact */}
          <Panel className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Contact</p>
              {!editing && (
                <button
                  onClick={() => {
                    setEdit({ name: lead.name, email: lead.email, phone: lead.phone });
                    setEditing(true);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3d5afe] hover:underline"
                >
                  <Pencil size={12} /> Edit
                </button>
              )}
            </div>
            {editing ? (
              <div className="mt-3 grid gap-2">
                {(["name", "email", "phone"] as const).map((k) => (
                  <div key={k}>
                    <label htmlFor={`le-${k}`} className={adminLabel}>
                      {k === "phone" ? "Phone / WhatsApp" : k[0].toUpperCase() + k.slice(1)}
                    </label>
                    <input
                      id={`le-${k}`}
                      value={edit[k]}
                      onChange={(e) => setEdit({ ...edit, [k]: e.target.value })}
                      className={cn(adminInput, "py-2")}
                    />
                  </div>
                ))}
                <div className="mt-1 flex gap-2">
                  <button
                    onClick={saveEdit}
                    disabled={busy !== null}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                  >
                    {busy === "edit" && <Loader2 size={14} className="animate-spin" />} Save
                  </button>
                  <button onClick={() => setEditing(false)} className="rounded-md border border-border px-3 py-2 text-sm font-semibold">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <dl className="mt-2 space-y-1.5 text-sm">
                <div className="flex gap-2">
                  <dt className="w-14 shrink-0 text-muted-foreground">Email</dt>
                  <dd className="min-w-0 break-words text-ink">{lead.email || "—"}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-14 shrink-0 text-muted-foreground">Phone</dt>
                  <dd className="text-ink">{lead.phone || "—"}</dd>
                </div>
                {lead.lastContactAt && (
                  <div className="flex gap-2">
                    <dt className="w-14 shrink-0 text-muted-foreground">Last</dt>
                    <dd className="text-ink">contacted {leadDateTime(lead.lastContactAt)}</dd>
                  </div>
                )}
              </dl>
            )}
          </Panel>

          {/* Source and answers */}
          <Panel className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Where they came from</p>
            <dl className="mt-2 space-y-1.5 text-sm">
              {(
                [
                  ["Campaign", lead.campaign],
                  ["Ad", lead.adName],
                  ["Form", lead.formName],
                  ["Platform", ({ ig: "Instagram", fb: "Facebook", msg: "Messenger", wa: "WhatsApp" } as Record<string, string>)[lead.platform.toLowerCase()] ?? lead.platform],
                  ["Date", leadDateTime(lead.leadAt)],
                ] as const
              )
                .filter(([, v]) => v && v !== "—")
                .map(([k, v]) => (
                  <div key={k} className="flex gap-2">
                    <dt className="w-20 shrink-0 text-muted-foreground">{k}</dt>
                    <dd className="min-w-0 break-words text-ink">{v}</dd>
                  </div>
                ))}
            </dl>
            {lead.answers.length > 0 && (
              <>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Their answers</p>
                <dl className="mt-2 space-y-2.5 text-sm">
                  {lead.answers.map((a, i) => (
                    <div key={i}>
                      <dt className="text-xs text-muted-foreground">{a.q}</dt>
                      <dd className="break-words text-ink">{a.a}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </Panel>
        </aside>
      </div>
    </div>
  );
}
