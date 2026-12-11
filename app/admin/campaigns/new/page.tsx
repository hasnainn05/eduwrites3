"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ArrowLeft, FlaskConical, Loader2, Send, Users } from "lucide-react";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { Panel, adminInput, adminLabel } from "@/components/admin/ui";
import { cn } from "@/lib/utils";
import { LEAD_STATUSES, LEAD_STATUS_META, leadApi, type Lead } from "@/lib/adminLeads";
import { CAMPAIGN_LANGUAGES } from "@/lib/adminMail";

type Kind = "leads" | "students" | "both" | "list";
const KINDS: { id: Kind; label: string; hint: string }[] = [
  { id: "leads", label: "Leads", hint: "People from your ads and messages" },
  { id: "students", label: "Students", hint: "Everyone with an EduWrites account" },
  { id: "both", label: "Leads + students", hint: "Both, each person once" },
  { id: "list", label: "Paste emails", hint: "Any list of addresses" },
];

/** Write a campaign, choose who gets it, test it, send it. */
export default function NewCampaign() {
  const router = useRouter();
  const me = useAdminAccount().account;
  const [kind, setKind] = useState<Kind>("leads");
  const [statuses, setStatuses] = useState<string[]>([]);
  const [leadCampaign, setLeadCampaign] = useState("");
  const [emails, setEmails] = useState("");
  const [language, setLanguage] = useState("en");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [leadCampaigns, setLeadCampaigns] = useState<string[]>([]);
  const [preview, setPreview] = useState<{ count: number; unsubscribed: number } | null>(null);
  const [busy, setBusy] = useState<"" | "test" | "send">("");

  useEffect(() => {
    leadApi<Lead[]>("/api/admin/leads")
      .then((ls) => setLeadCampaigns([...new Set(ls.map((l) => l.campaign).filter(Boolean))].sort()))
      .catch(() => {});
  }, []);

  const audience = useMemo(
    () => ({ kind, statuses: kind === "leads" || kind === "both" ? statuses : [], campaign: kind === "leads" || kind === "both" ? leadCampaign : "", emails: kind === "list" ? emails : "" }),
    [kind, statuses, leadCampaign, emails],
  );

  useEffect(() => {
    setPreview(null);
    const t = setTimeout(() => {
      leadApi<{ count: number; unsubscribed: number }>("/api/admin/campaigns/preview", {
        method: "POST",
        body: JSON.stringify({ audience }),
      })
        .then(setPreview)
        .catch(() => {});
    }, 300);
    return () => clearTimeout(t);
  }, [audience]);

  const ready = subject.trim() && body.trim();

  const test = async () => {
    setBusy("test");
    try {
      const r = await leadApi<{ to: string }>("/api/admin/campaigns/test", {
        method: "POST",
        body: JSON.stringify({ subject, body, language }),
      });
      toast.success(`Test sent to ${r.to}`);
    } catch (e: any) {
      toast.error(e?.message || "Couldn't send the test");
    }
    setBusy("");
  };

  const send = async () => {
    if (!preview?.count) return;
    if (!confirm(`Send "${subject.trim()}" to ${preview.count} ${preview.count === 1 ? "person" : "people"} now?`)) return;
    setBusy("send");
    try {
      const r = await leadApi<{ id: string }>("/api/admin/campaigns", {
        method: "POST",
        body: JSON.stringify({ subject, body, language, audience }),
      });
      router.push(`/admin/campaigns/${r.id}`);
    } catch (e: any) {
      toast.error(e?.message || "Couldn't start the campaign");
      setBusy("");
    }
  };

  const insert = (token: string) => setBody((b) => (b ? `${b}${b.endsWith(" ") || b.endsWith("\n") ? "" : " "}${token}` : token));

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <Link href="/admin/campaigns" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink">
        <ArrowLeft size={15} /> Campaigns
      </Link>
      <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">New campaign</h1>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
        <div className="space-y-5">
          <Panel className="p-5">
            <h2 className="font-semibold text-ink">Who gets it</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {KINDS.map((k) => (
                <button
                  key={k.id}
                  onClick={() => setKind(k.id)}
                  className={cn(
                    "rounded-lg border px-4 py-3 text-left",
                    kind === k.id ? "border-[#3d5afe] bg-[#eceeff]/60 ring-1 ring-[#3d5afe]" : "border-border hover:bg-secondary/60",
                  )}
                >
                  <span className="block text-sm font-semibold text-ink">{k.label}</span>
                  <span className="block text-xs text-muted-foreground">{k.hint}</span>
                </button>
              ))}
            </div>

            {(kind === "leads" || kind === "both") && (
              <div className="mt-4 space-y-3">
                <div>
                  <p className={adminLabel}>Lead status</p>
                  <div className="flex flex-wrap gap-1.5">
                    {LEAD_STATUSES.map((s) => {
                      const on = statuses.includes(s);
                      return (
                        <button
                          key={s}
                          onClick={() => setStatuses(on ? statuses.filter((x) => x !== s) : [...statuses, s])}
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
                            on ? "bg-slate-900 text-white ring-slate-900" : "bg-white text-ink ring-border hover:bg-secondary",
                          )}
                        >
                          {LEAD_STATUS_META[s].label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {statuses.length ? "Only leads with these statuses." : "None chosen = every status."}
                  </p>
                </div>
                {leadCampaigns.length > 0 && (
                  <div>
                    <label htmlFor="nc-campaign" className={adminLabel}>
                      Ad campaign
                    </label>
                    <select
                      id="nc-campaign"
                      value={leadCampaign}
                      onChange={(e) => setLeadCampaign(e.target.value)}
                      className={cn(adminInput, "select-chevron")}
                    >
                      <option value="">All campaigns</option>
                      {leadCampaigns.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {kind === "list" && (
              <div className="mt-4">
                <label htmlFor="nc-emails" className={adminLabel}>
                  Email addresses
                </label>
                <textarea
                  id="nc-emails"
                  rows={5}
                  value={emails}
                  onChange={(e) => setEmails(e.target.value)}
                  placeholder={"one per line, or separated by commas\nSara Khan <sara@example.com> also works"}
                  className={cn(adminInput, "h-auto py-2.5 font-mono text-xs")}
                />
              </div>
            )}

            <p className="mt-4 flex items-center gap-2 rounded-md bg-secondary/70 px-3 py-2.5 text-sm text-ink">
              <Users size={16} className="text-muted-foreground" />
              {preview === null ? (
                <span className="text-muted-foreground">Counting…</span>
              ) : (
                <span>
                  <strong>{preview.count}</strong> {preview.count === 1 ? "person" : "people"} will get this email
                  {preview.unsubscribed > 0 && (
                    <span className="text-muted-foreground"> · unsubscribed addresses are left out</span>
                  )}
                </span>
              )}
            </p>
          </Panel>

          <Panel className="space-y-4 p-5">
            <h2 className="font-semibold text-ink">Email</h2>
            <div>
              <label htmlFor="nc-subject" className={adminLabel}>
                Subject
              </label>
              <input
                id="nc-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. 20% off your next order this week"
                className={adminInput}
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-end justify-between gap-2">
                <label htmlFor="nc-body" className="text-sm font-medium text-ink">
                  Message
                </label>
                <button onClick={() => insert("{first_name}")} className="text-xs font-semibold text-[#3d5afe] hover:underline">
                  + First name
                </button>
              </div>
              <textarea
                id="nc-body"
                rows={12}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={"Hi {first_name},\n\nThis week only, get 20% off your order with the code WELCOME20.\n\nOrder here: https://eduwrites.com/order\n\nThe EduWrites team"}
                className={cn(adminInput, "h-auto py-2.5 leading-relaxed")}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                {"{first_name}"} becomes each person&apos;s first name (left out when we don&apos;t know it). Links become
                clickable. Replies go to info@eduwrites.com and appear in the Inbox.
              </p>
            </div>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel className="space-y-4 p-5">
            <div>
              <label htmlFor="nc-lang" className={adminLabel}>
                Footer language
              </label>
              <select id="nc-lang" value={language} onChange={(e) => setLanguage(e.target.value)} className={cn(adminInput, "select-chevron")}>
                {CAMPAIGN_LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-muted-foreground">
                For the unsubscribe line and page. Write the message itself in the language you want; students with an
                account see the footer in their own language.
              </p>
            </div>
            <button
              onClick={test}
              disabled={!ready || !!busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary disabled:opacity-50"
            >
              {busy === "test" ? <Loader2 size={15} className="animate-spin" /> : <FlaskConical size={15} />} Send a test to{" "}
              {me?.email ? "me" : "myself"}
            </button>
            <button
              onClick={send}
              disabled={!ready || !preview?.count || !!busy}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#3d5afe] px-4 py-3 text-sm font-semibold text-white hover:bg-[#3246e8] disabled:opacity-50"
            >
              {busy === "send" ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
              Send to {preview?.count ?? "…"} {preview?.count === 1 ? "person" : "people"}
            </button>
            <p className="text-xs text-muted-foreground">
              Keep this page open while it sends (about 50 emails every few seconds). Your Resend plan&apos;s daily limit
              applies; if it&apos;s reached, the campaign pauses and you can continue the next day.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
