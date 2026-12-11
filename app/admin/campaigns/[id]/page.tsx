"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "react-toastify";
import { AlertTriangle, ArrowLeft, Loader2, Play } from "lucide-react";
import { CampaignStatus, audienceLabel } from "@/components/admin/campaign";
import { Badge, Panel } from "@/components/admin/ui";
import { cn } from "@/lib/utils";
import { leadApi } from "@/lib/adminLeads";
import { CAMPAIGN_LANGUAGES, mailDateTime, type Campaign } from "@/lib/adminMail";

type Recipient = { email: string; name: string | null; status: string; error: string | null; sent_at: string | null };
const TONE: Record<string, string> = { sent: "completed", pending: "neutral", failed: "cancelled", skipped: "pending" };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function CampaignPage() {
  const { id } = useParams<{ id: string }>();
  const [c, setC] = useState<Campaign | null>(null);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const running = useRef(false);

  const load = useCallback(
    () =>
      leadApi<{ campaign: Campaign; recipients: Recipient[] }>(`/api/admin/campaigns/${id}`).then((d) => {
        setC(d.campaign);
        setRecipients(d.recipients);
        return d.campaign;
      }),
    [id],
  );

  const run = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    setSending(true);
    setError("");
    try {
      for (let i = 0; i < 2000; i++) {
        const res = await fetch(`/api/admin/campaigns/${id}/send`, { method: "POST", credentials: "include" });
        const d = await res.json().catch(() => ({}));
        if (res.status === 429 && d.retryAfter) {
          await wait(d.retryAfter * 1000 + 500);
          continue;
        }
        if (!res.ok) {
          setError(d.message || "Sending stopped. Please try again.");
          break;
        }
        setC((prev) => (prev ? { ...prev, sent: d.sent, failed: d.failed } : prev));
        if (d.done) {
          toast.success("Campaign sent");
          break;
        }
        await wait(600);
      }
    } catch {
      setError("Connection lost. Press Continue sending to carry on.");
    }
    running.current = false;
    setSending(false);
    load().catch(() => {});
  }, [id, load]);

  useEffect(() => {
    load()
      .then((camp) => {
        if (camp.status === "sending") run();
      })
      .catch(() => toast.error("Couldn't load this campaign."));
  }, [load, run]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: recipients.length };
    for (const r of recipients) m[r.status] = (m[r.status] ?? 0) + 1;
    return m;
  }, [recipients]);

  if (!c) {
    return (
      <div className="flex justify-center p-16">
        <Loader2 className="animate-spin text-muted-foreground" />
      </div>
    );
  }
  const pct = c.total ? Math.round((c.sent / c.total) * 100) : 0;
  const shown = recipients.filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <Link href="/admin/campaigns" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink">
        <ArrowLeft size={15} /> Campaigns
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{c.subject}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {audienceLabel(c.audience)} · {CAMPAIGN_LANGUAGES.find((l) => l.id === c.language)?.label} footer ·{" "}
            {mailDateTime(c.created_at)}
            {c.created_by ? ` · by ${c.created_by}` : ""}
          </p>
        </div>
        <CampaignStatus c={sending ? { ...c, status: "sending" } : c} />
      </div>

      <Panel className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm text-ink">
            <strong className="text-lg">{c.sent}</strong> of {c.total} sent
            {c.failed > 0 && <span className="text-red-600"> · {c.failed} failed</span>}
          </p>
          <span className="text-sm text-muted-foreground">{pct}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-[#3d5afe] transition-all" style={{ width: `${pct}%` }} />
        </div>
        {sending && (
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 size={14} className="animate-spin" /> Sending… keep this page open.
          </p>
        )}
        {error && (
          <p className="mt-3 flex items-start gap-2 rounded-md bg-amber-50 px-3 py-2.5 text-sm text-amber-900 ring-1 ring-inset ring-amber-200">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" /> {error}
          </p>
        )}
        {!sending && c.status !== "sent" && (
          <button
            onClick={run}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8]"
          >
            <Play size={15} /> Continue sending
          </button>
        )}
      </Panel>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel className="p-5">
          <h2 className="font-semibold text-ink">Message</h2>
          <div className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink">{c.body}</div>
        </Panel>
        <Panel className="overflow-hidden">
          <div className="flex flex-wrap gap-1 border-b border-border p-3">
            {["all", "sent", "pending", "failed", "skipped"]
              .filter((s) => s === "all" || counts[s])
              .map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-semibold capitalize",
                    filter === s ? "bg-slate-900 text-white" : "text-muted-foreground hover:bg-secondary hover:text-ink",
                  )}
                >
                  {s} <span className="text-xs opacity-75">{counts[s] ?? 0}</span>
                </button>
              ))}
          </div>
          <ul className="max-h-[480px] divide-y divide-border overflow-y-auto">
            {shown.map((r) => (
              <li key={r.email} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                <span className="min-w-0 flex-1">
                  <Link href={`/admin/inbox?c=${encodeURIComponent(r.email)}`} className="block truncate text-ink hover:underline">
                    {r.name ? `${r.name} · ` : ""}
                    {r.email}
                  </Link>
                  {r.error && <span className="block truncate text-xs text-muted-foreground">{r.error}</span>}
                </span>
                <Badge tone={TONE[r.status] ?? "neutral"}>{r.status}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
