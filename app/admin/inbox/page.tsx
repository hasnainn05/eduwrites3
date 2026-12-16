"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  BellOff,
  FileText,
  ShieldAlert,
  ShieldCheck,
  Contact,
  Download,
  Inbox as InboxIcon,
  Loader2,
  Mail,
  MailOpen,
  Megaphone,
  Paperclip,
  PenSquare,
  RefreshCw,
  Reply,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { useAdminActivity } from "@/components/admin/AdminActivity";
import { MailComposer } from "@/components/admin/MailComposer";
import { Badge, EmptyState, Panel, SearchInput } from "@/components/admin/ui";
import { cn } from "@/lib/utils";
import { leadApi, LEAD_STATUS_META, type LeadStatus } from "@/lib/adminLeads";
import {
  fileSize,
  mailDate,
  mailDateTime,
  reSubject,
  type Conversation,
  type ConversationDetail,
  type MailDraft,
  type MailMessage,
} from "@/lib/adminMail";

type Box = "inbox" | "unread" | "sent" | "drafts" | "junk" | "all";
const BOXES: { id: Box; label: string }[] = [
  { id: "inbox", label: "Inbox" },
  { id: "unread", label: "Unread" },
  { id: "sent", label: "Sent" },
  { id: "drafts", label: "Drafts" },
  { id: "junk", label: "Junk" },
  { id: "all", label: "All" },
];

function Initial({ name, email }: { name: string; email: string }) {
  const ch = (name || email).trim()[0]?.toUpperCase() ?? "?";
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eceeff] text-sm font-semibold text-[#3d5afe]">
      {ch}
    </span>
  );
}

/** One email in a conversation. Received emails can be shown formatted (their HTML, sandboxed). */
function Message({ m }: { m: MailMessage }) {
  const [formatted, setFormatted] = useState(false);
  const incoming = m.direction === "in";
  return (
    <div className={cn("rounded-lg border p-4", incoming ? "border-border bg-white" : "border-[#d9ddff] bg-[#f5f6ff]")}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="text-sm font-semibold text-ink">
          {incoming ? m.contactName || m.from : "EduWrites"}
          <span className="ml-1.5 font-normal text-muted-foreground">
            {incoming ? `<${m.from}>` : `to ${m.to}${m.by ? ` · by ${m.by}` : ""}`}
          </span>
        </p>
        <time className="text-xs text-muted-foreground" dateTime={m.createdAt}>
          {mailDateTime(m.createdAt)}
        </time>
      </div>
      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-ink">
        {m.campaignId && (
          <Link href={`/admin/campaigns/${m.campaignId}`} title="Sent as part of a campaign">
            <Badge tone="gold">
              <Megaphone size={11} /> Campaign
            </Badge>
          </Link>
        )}
        {m.subject || "(no subject)"}
      </p>
      {formatted ? (
        <iframe
          title={m.subject || "Email"}
          src={`/api/admin/mail/html?id=${m.id}`}
          sandbox="allow-popups allow-popups-to-escape-sandbox"
          className="mt-3 h-[480px] w-full rounded-md border border-border bg-white"
        />
      ) : (
        <div className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink">{m.text || "(empty)"}</div>
      )}
      {m.hasHtml && (
        <button onClick={() => setFormatted(!formatted)} className="mt-2 text-xs font-semibold text-[#3d5afe] hover:underline">
          {formatted ? "Show as plain text" : "Show formatted email"}
        </button>
      )}
      {m.attachments.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {m.attachments.map((a) => (
            <li key={a.key}>
              <a
                href={`/api/admin/mail/attachment?id=${m.id}&key=${encodeURIComponent(a.key)}`}
                className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-ink hover:bg-secondary"
              >
                <Paperclip size={12} />
                <span className="truncate">{a.name}</span>
                <span className="text-muted-foreground">{fileSize(a.size)}</span>
                <Download size={12} className="text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ConversationView({
  email,
  onClose,
  onChanged,
}: {
  email: string;
  onClose: () => void;
  onChanged: () => void;
}) {
  const isSuper = useAdminAccount().account?.role === "super_admin";
  const activity = useAdminActivity();
  const [c, setC] = useState<ConversationDetail | null>(null);
  const [replying, setReplying] = useState(false);

  const load = useCallback(
    () =>
      leadApi<ConversationDetail>(`/api/admin/mail/conversation?email=${encodeURIComponent(email)}`)
        .then(setC)
        .catch(() => toast.error("Couldn't load this conversation.")),
    [email],
  );
  useEffect(() => {
    setC(null);
    setReplying(false);
  }, [email]);
  useEffect(() => {
    load().then(onChanged);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load, activity]);

  if (!c) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="animate-spin text-muted-foreground" />
      </div>
    );
  }
  const lastIn = [...c.messages].reverse().find((m) => m.direction === "in");
  const last = c.messages[c.messages.length - 1];

  const markUnread = async () => {
    await leadApi(`/api/admin/mail/conversation?email=${encodeURIComponent(email)}`, {
      method: "PATCH",
      body: JSON.stringify({ read: false }),
    }).catch(() => {});
    onChanged();
    onClose();
  };
  const toggleUnsub = async () => {
    try {
      await leadApi("/api/admin/mail/unsubscribe", {
        method: "POST",
        body: JSON.stringify({ email, unsubscribed: !c.unsubscribed }),
      });
      toast.success(c.unsubscribed ? "They'll get campaigns again" : "They won't get campaigns any more");
      load();
    } catch (e: any) {
      toast.error(e?.message || "Couldn't change this");
    }
  };
  const toggleJunk = async () => {
    try {
      await leadApi(`/api/admin/mail/conversation?email=${encodeURIComponent(email)}`, {
        method: "PATCH",
        body: JSON.stringify({ junk: !c.junk }),
      });
      toast.success(c.junk ? "Moved back to the inbox" : "Moved to Junk. Their future emails will go there too.");
      onChanged();
      onClose();
    } catch (e: any) {
      toast.error(e?.message || "Couldn't change this");
    }
  };
  const remove = async () => {
    if (!confirm(`Delete every email with ${email}? This can't be undone.`)) return;
    try {
      await leadApi(`/api/admin/mail/conversation?email=${encodeURIComponent(email)}`, { method: "DELETE" });
      toast.success("Conversation deleted");
      onChanged();
      onClose();
    } catch (e: any) {
      toast.error(e?.message || "Couldn't delete");
    }
  };

  const status = c.lead?.status as LeadStatus | undefined;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start gap-3">
        <button onClick={onClose} aria-label="Back to inbox" className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary lg:hidden">
          <ArrowLeft size={18} />
        </button>
        <Initial name={c.name} email={c.email} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold text-ink">{c.name || c.email}</h2>
          <p className="truncate text-sm text-muted-foreground">{c.email}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {c.lead && (
              <Link href={`/admin/leads/${c.lead.id}`}>
                <Badge tone={status ? LEAD_STATUS_META[status]?.tone : "neutral"}>
                  <Contact size={11} /> Lead · {status ? LEAD_STATUS_META[status]?.label : ""}
                </Badge>
              </Link>
            )}
            {c.user && (
              <Badge>
                <UserRound size={11} /> Has an account
              </Badge>
            )}
            {c.unsubscribed && (
              <Badge tone="cancelled">
                <BellOff size={11} /> Unsubscribed from campaigns
              </Badge>
            )}
            {c.junk && (
              <Badge tone="cancelled">
                <ShieldAlert size={11} /> Junk
              </Badge>
            )}
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={markUnread} title="Mark as unread" className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-ink">
            <Mail size={17} />
          </button>
          <button
            onClick={toggleJunk}
            title={c.junk ? "Not junk: move back to the inbox" : "Junk: move this sender's emails to Junk"}
            aria-label={c.junk ? "Not junk" : "Junk"}
            className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-ink"
          >
            {c.junk ? <ShieldCheck size={17} /> : <ShieldAlert size={17} />}
          </button>
          <button
            onClick={toggleUnsub}
            title={c.unsubscribed ? "Send them campaigns again" : "Stop campaigns to this person"}
            className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-ink"
          >
            <BellOff size={17} />
          </button>
          {isSuper && (
            <button onClick={remove} title="Delete conversation" className="rounded-md p-2 text-muted-foreground hover:bg-red-50 hover:text-red-600">
              <Trash2 size={17} />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {c.messages.map((m) => (
          <Message key={m.id} m={m} />
        ))}
      </div>

      {replying ? (
        <Panel className="p-4">
          <MailComposer
            to={c.email}
            name={c.name}
            subject={reSubject((lastIn ?? last)?.subject ?? "")}
            inReplyTo={lastIn?.messageId || undefined}
            autoFocus
            onSent={() => {
              setReplying(false);
              load();
              onChanged();
            }}
            onCancel={() => setReplying(false)}
          />
        </Panel>
      ) : (
        <button
          onClick={() => setReplying(true)}
          className="inline-flex items-center gap-2 rounded-md bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8]"
        >
          <Reply size={15} /> Reply
        </button>
      )}
    </div>
  );
}

type MailboxStatus = { configured: boolean; user: string; lastCheck: string | null; lastOk: string | null; error: string | null };

const ago = (iso: string) => {
  const m = Math.round((Date.now() - Date.parse(iso)) / 60000);
  return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : mailDate(iso);
};

/**
 * The Hostinger mailbox: a GitHub job (scripts/mail-sync.mjs) copies new
 * emails in every few minutes. Shows its last check and any problem.
 */
function MailboxBar({ onChecked }: { onChecked: () => void }) {
  const [s, setS] = useState<MailboxStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const fetchStatus = useCallback(() => leadApi<MailboxStatus>("/api/admin/mail/check").then(setS), []);
  useEffect(() => {
    fetchStatus().catch(() => {});
  }, [fetchStatus]);
  if (!s) return null;
  const refresh = async () => {
    setBusy(true);
    await Promise.all([fetchStatus(), onChecked()]).catch(() => toast.error("Couldn't refresh"));
    setBusy(false);
  };
  // GitHub runs the check every 5 minutes, sometimes later; an hour without one means it stopped.
  const stale = Boolean(s.lastCheck && Date.now() - Date.parse(s.lastCheck) > 60 * 60_000);
  const warn = !s.configured || !s.lastCheck || s.error || stale;
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg px-3.5 py-2.5 text-sm ring-1 ring-inset",
        warn ? "bg-amber-50 text-amber-900 ring-amber-200" : "bg-secondary/60 text-muted-foreground ring-border",
      )}
    >
      <span className="min-w-0 flex-1">
        {!s.configured ? (
          <>
            <strong>{s.user}</strong> isn&apos;t connected yet: add the secret <code>MAIL_SYNC_SECRET</code> in Cloudflare, and the same
            value plus <code>IMAP_PASSWORD</code> in GitHub (Settings → Secrets and variables → Actions).
          </>
        ) : !s.lastCheck ? (
          <>
            Waiting for the first check of <strong>{s.user}</strong> (GitHub Actions, &ldquo;Mailbox check&rdquo;).
          </>
        ) : s.error ? (
          <>
            Couldn&apos;t read <strong>{s.user}</strong>: {s.error}
            {s.lastOk ? ` (last success ${ago(s.lastOk)})` : ""}
          </>
        ) : stale ? (
          <>
            No check of <strong>{s.user}</strong> since {ago(s.lastCheck)}: see &ldquo;Mailbox check&rdquo; in GitHub Actions.
          </>
        ) : (
          <>
            Connected to <strong className="text-ink">{s.user}</strong> · checked {ago(s.lastCheck)} · new emails arrive within
            about 5–15 minutes
          </>
        )}
      </span>
      <button
        onClick={refresh}
        disabled={busy}
        className="inline-flex items-center gap-1.5 font-semibold text-[#3d5afe] hover:underline disabled:opacity-50"
      >
        <RefreshCw size={14} className={busy ? "animate-spin" : ""} /> Refresh
      </button>
    </div>
  );
}

function InboxPage() {
  const router = useRouter();
  const params = useSearchParams();
  const selected = params.get("c") ?? "";
  const [box, setBox] = useState<Box>("inbox");
  const [query, setQuery] = useState("");
  const [list, setList] = useState<Conversation[] | null>(null);
  const [unread, setUnread] = useState(0);
  const [draftTotal, setDraftTotal] = useState(0);
  const [drafts, setDrafts] = useState<MailDraft[] | null>(null);
  const [draft, setDraft] = useState<MailDraft | undefined>(undefined);
  const [composing, setComposing] = useState(params.get("new") !== null);
  const activity = useAdminActivity();

  const load = useCallback(() => {
    const q = new URLSearchParams({ box: box === "all" || box === "drafts" ? "" : box, q: query.trim() });
    return Promise.all([
      leadApi<{ conversations: Conversation[]; unread: number; drafts: number }>(`/api/admin/mail?${q}`).then((d) => {
        setList(d.conversations);
        setUnread(d.unread);
        setDraftTotal(d.drafts);
      }),
      box === "drafts" ? leadApi<{ drafts: MailDraft[] }>("/api/admin/mail/drafts").then((d) => setDrafts(d.drafts)) : null,
    ]).catch(() => toast.error("Couldn't load the inbox. Please refresh."));
  }, [box, query]);
  const discardDraft = async (id: string) => {
    if (!confirm("Discard this draft?")) return;
    await leadApi(`/api/admin/mail/drafts?id=${id}`, { method: "DELETE" }).catch(() => toast.error("Couldn't discard it"));
    load();
  };
  const q = query.trim().toLowerCase();
  const shownDrafts = (drafts ?? []).filter((d) => !q || [d.to, d.subject, d.body].some((v) => v.toLowerCase().includes(q)));

  useEffect(() => {
    const t = setTimeout(load, query ? 250 : 0);
    return () => clearTimeout(t);
  }, [load, activity, query]);

  const open = (email: string) => {
    setComposing(false);
    setDraft(undefined);
    router.push(`/admin/inbox?c=${encodeURIComponent(email)}`, { scroll: false });
  };
  const close = () => router.push("/admin/inbox", { scroll: false });
  const showDetail = Boolean(selected) || composing;

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Inbox</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Emails to info@eduwrites.com, and everything you send from the admin panel.
          </p>
        </div>
        <button
          onClick={() => {
            setDraft(undefined);
            setComposing(true);
            if (selected) close();
          }}
          className="inline-flex items-center gap-2 self-start rounded-md bg-[#3d5afe] px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8] sm:self-auto"
        >
          <PenSquare size={15} /> New email
        </button>
      </div>

      <MailboxBar onChecked={load} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <Panel className={cn("self-start overflow-hidden", showDetail && "hidden lg:block")}>
          <div className="space-y-3 border-b border-border p-3">
            <div className="flex flex-wrap gap-1">
              {BOXES.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setBox(b.id)}
                  className={cn(
                    "shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold",
                    box === b.id ? "bg-slate-900 text-white" : "text-muted-foreground hover:bg-secondary hover:text-ink",
                  )}
                >
                  {b.label}
                  {b.id === "unread" && unread > 0 && (
                    <span className={cn("ml-1.5 text-xs", box === b.id ? "text-white/80" : "text-[#3d5afe]")}>{unread}</span>
                  )}
                  {b.id === "drafts" && draftTotal > 0 && (
                    <span className={cn("ml-1.5 text-xs", box === b.id ? "text-white/80" : "text-muted-foreground")}>{draftTotal}</span>
                  )}
                </button>
              ))}
            </div>
            <SearchInput value={query} onChange={setQuery} placeholder="Search name, email or subject" />
          </div>
          {box === "drafts" ? (
            drafts === null ? (
              <div className="flex justify-center py-16">
                <Loader2 className="animate-spin text-muted-foreground" />
              </div>
            ) : shownDrafts.length === 0 ? (
              <EmptyState
                icon={FileText}
                title={query ? "Nothing found" : "No drafts"}
                description="Emails you start writing are saved here until you send them."
              />
            ) : (
              <ul className="max-h-[70vh] divide-y divide-border overflow-y-auto">
                {shownDrafts.map((d) => (
                  <li key={d.id} className="flex items-start gap-2 px-4 py-3 hover:bg-secondary/60">
                    <button
                      onClick={() => {
                        setDraft(d);
                        setComposing(true);
                        if (selected) close();
                      }}
                      className="min-w-0 flex-1 text-left"
                    >
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-sm font-medium text-ink">
                          <span className="text-red-600">Draft</span> · {d.to || "(no recipient)"}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">{mailDate(d.updatedAt)}</span>
                      </span>
                      <span className="block truncate text-sm text-ink/80">{d.subject || "(no subject)"}</span>
                      <span className="block truncate text-xs text-muted-foreground">{d.body.replace(/\s+/g, " ")}</span>
                    </button>
                    <button
                      onClick={() => discardDraft(d.id)}
                      aria-label="Discard draft"
                      title="Discard draft"
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </li>
                ))}
              </ul>
            )
          ) : list === null ? (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-muted-foreground" />
            </div>
          ) : list.length === 0 ? (
            <EmptyState
              icon={box === "sent" ? MailOpen : box === "junk" ? ShieldAlert : InboxIcon}
              title={query ? "Nothing found" : box === "unread" ? "All read" : box === "junk" ? "No junk" : "No emails yet"}
              description={
                query
                  ? "Try another name or address."
                  : box === "sent"
                    ? "Emails you send that haven't had a reply show here."
                    : box === "junk"
                      ? "Open a conversation and press the shield button to move a sender here. Their future emails will land here too."
                      : "Emails to info@eduwrites.com appear here once the mailbox is connected."
              }
            />
          ) : (
            <ul className="max-h-[70vh] divide-y divide-border overflow-y-auto">
              {list.map((c) => (
                <li key={c.email}>
                  <button
                    onClick={() => open(c.email)}
                    className={cn(
                      "flex w-full gap-3 px-4 py-3 text-left hover:bg-secondary/60",
                      selected === c.email && "bg-[#eceeff]/70",
                    )}
                  >
                    <Initial name={c.name} email={c.email} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className={cn("truncate text-sm text-ink", c.unread > 0 ? "font-bold" : "font-medium")}>
                          {c.name || c.email}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">{mailDate(c.lastAt)}</span>
                      </span>
                      <span className={cn("block truncate text-sm", c.unread > 0 ? "font-semibold text-ink" : "text-ink/80")}>
                        {c.lastDirection === "out" && <span className="text-muted-foreground">You: </span>}
                        {c.subject || "(no subject)"}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="truncate text-xs text-muted-foreground">{c.snippet}</span>
                        {c.unread > 0 && <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-[#3d5afe]" aria-label="Unread" />}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <div className={cn(!showDetail && "hidden lg:block")}>
          {composing ? (
            <Panel className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-ink">{draft ? "Draft" : "New email"}</h2>
                <button onClick={() => setComposing(false)} aria-label="Close" className="rounded p-1 text-muted-foreground hover:bg-secondary">
                  <X size={18} />
                </button>
              </div>
              <MailComposer
                key={draft?.id ?? "new"}
                to={draft ? undefined : (params.get("to") ?? undefined)}
                draft={draft}
                autoFocus
                onDraftSaved={load}
                onSent={(to) => {
                  setComposing(false);
                  load();
                  open(to);
                }}
                onCancel={() => setComposing(false)}
              />
            </Panel>
          ) : selected ? (
            <ConversationView email={selected} onClose={close} onChanged={load} />
          ) : (
            <Panel>
              <EmptyState
                icon={Mail}
                title="Choose a conversation"
                description="Or write a new email to anyone. For one email to many people, use Campaigns."
                action={
                  <Link href="/admin/campaigns" className="text-sm font-semibold text-[#3d5afe] hover:underline">
                    Go to Campaigns
                  </Link>
                }
              />
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Inbox() {
  return (
    <Suspense>
      <InboxPage />
    </Suspense>
  );
}
