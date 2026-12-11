"use client";

// The delivered files of an order, the student's revision requests, and the
// form to ask for a revision (only while the order is "delivered").
import { useRef, useState } from "react";
import { Download, FileText, MessageSquareText, Paperclip, RotateCcw, Send, X } from "lucide-react";
import { toast } from "react-toastify";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";
import { cn, formatDate } from "@/lib/utils";

export interface FileRef {
  url: string;
  filename: string;
  uploadedAt?: string;
}

export interface Revision {
  _id: string;
  message: string;
  createdAt: string;
  files: FileRef[];
}

/** One delivery from the team: a message and the files sent with it. */
export type Delivery = Revision;

// Same limits as the server (lib/orders.ts).
const MAX_FILES = 10;
const MAX_FILE_MB = 25;
const MIN_MESSAGE = 10;

/** The finished files, newest first, each with a download button. */
export function DeliveredFiles({ files, dates = true }: { files: FileRef[]; dates?: boolean }) {
  const { t, lang } = useI18n();
  const p = t.profile;
  if (files.length === 0) return <p className="mt-2 text-sm text-muted-foreground">{p.preparing}</p>;
  return (
    <ul className="mt-2 space-y-2">
      {[...files].reverse().map((f, i) => (
        <li key={`${f.url}-${i}`} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5">
          <FileText size={16} className="shrink-0 text-gold" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{f.filename}</p>
            {dates && f.uploadedAt && (
              <p className="text-xs text-muted-foreground">{fill(p.delivered, { date: formatDate(f.uploadedAt, lang) })}</p>
            )}
          </div>
          <a
            href={f.url}
            download={f.filename}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-xs font-semibold text-white hover:bg-ink-soft"
          >
            <Download size={14} aria-hidden /> {p.download}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** One delivery: its date, the team's message and its files. */
function DeliveryCard({ d }: { d: Delivery }) {
  const { t, lang } = useI18n();
  const p = t.profile;
  return (
    <div>
      <p className="text-xs text-muted-foreground">{fill(p.delivered, { date: formatDate(d.createdAt, lang) })}</p>
      {d.message && (
        <div className="mt-2 rounded-lg bg-gold-soft/40 px-3 py-2.5 ring-1 ring-inset ring-gold/30">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            <MessageSquareText size={14} className="text-gold" aria-hidden /> {p.teamMessage}
          </p>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink">{d.message}</p>
        </div>
      )}
      {d.files.length > 0 && <DeliveredFiles files={d.files} dates={false} />}
    </div>
  );
}

/** What the team delivered: the latest delivery, with earlier ones folded away. */
export function Deliveries({ deliveries }: { deliveries: Delivery[] }) {
  const { t } = useI18n();
  const p = t.profile;
  if (deliveries.length === 0) return <p className="mt-2 text-sm text-muted-foreground">{p.preparing}</p>;
  const latest = deliveries[deliveries.length - 1];
  const earlier = deliveries.slice(0, -1).reverse();
  return (
    <div className="mt-2">
      <DeliveryCard d={latest} />
      {earlier.length > 0 && (
        <details className="group mt-3 rounded-lg border border-border">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
            <FileText size={14} className="text-gold" aria-hidden />
            {fill(p.earlierDeliveries, { n: earlier.length })}
            <span className="ml-auto text-muted-foreground transition-transform group-open:rotate-180" aria-hidden>
              ▾
            </span>
          </summary>
          <div className="space-y-4 border-t border-border px-3 py-3">
            {earlier.map((d) => (
              <DeliveryCard key={d._id} d={d} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

/** Past revision requests, collapsed by default. */
export function RevisionHistory({ revisions }: { revisions: Revision[] }) {
  const { t, lang } = useI18n();
  const p = t.profile;
  if (revisions.length === 0) return null;
  return (
    <details className="group mt-4 rounded-lg border border-border">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2.5 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
        <RotateCcw size={14} className="text-gold" aria-hidden />
        {fill(p.revisionHistory, { n: revisions.length })}
        <span className="ml-auto text-muted-foreground transition-transform group-open:rotate-180" aria-hidden>
          ▾
        </span>
      </summary>
      <ol className="space-y-3 border-t border-border px-3 py-3">
        {[...revisions].reverse().map((r) => (
          <li key={r._id} className="text-sm">
            <p className="text-xs font-semibold text-muted-foreground">{formatDate(r.createdAt, lang)}</p>
            <p className="mt-1 whitespace-pre-wrap leading-relaxed text-ink">{r.message}</p>
            {r.files.length > 0 && (
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {r.files.map((f, i) => (
                  <li key={`${f.url}-${i}`}>
                    <a
                      href={f.url}
                      download={f.filename}
                      className="inline-flex max-w-[220px] items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs text-ink hover:bg-secondary/70"
                    >
                      <Paperclip size={12} aria-hidden /> <span className="truncate">{f.filename}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </details>
  );
}

/** "Request a revision": instructions plus optional files. */
export function RevisionForm<T>({ orderId, onDone }: { orderId: string; onDone: (order: T) => void }) {
  const { t } = useI18n();
  const p = t.profile;
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList | null) => {
    const picked = Array.from(list ?? []);
    if (picked.some((f) => f.size > MAX_FILE_MB * 1024 * 1024)) {
      setError(fill(t.order.fileTooBig, { n: MAX_FILE_MB }));
      return;
    }
    setError("");
    setFiles((cur) => [...cur, ...picked].slice(0, MAX_FILES));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < MIN_MESSAGE) return setError(fill(p.revisionMin, { n: MIN_MESSAGE }));
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("message", message.trim());
      files.forEach((f) => fd.append("file", f));
      const res = await fetch(`/api/orders/${orderId}/revisions`, { method: "POST", body: fd, credentials: "include" });
      const data = await res.json().catch(() => null);
      if (!res.ok) return setError(data?.message || t.common.tryAgain);
      toast.success(p.revisionSent);
      setOpen(false);
      setMessage("");
      setFiles([]);
      onDone(data as T);
    } catch {
      setError(t.common.tryAgain);
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <div className="mt-4 flex flex-col gap-2 rounded-lg bg-secondary/70 p-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{p.deliveredHelp}</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-ink bg-white px-3.5 py-2 text-sm font-semibold text-ink hover:bg-ink hover:text-white"
        >
          <RotateCcw size={14} aria-hidden /> {p.requestRevision}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-4 rounded-lg border border-gold/60 bg-gold-soft/20 p-3.5 sm:p-4">
      <div className="flex items-start justify-between gap-3">
        <p className="font-semibold text-ink">{p.requestRevision}</p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={t.common.close}
          className="rounded p-1 text-muted-foreground hover:text-ink"
        >
          <X size={16} />
        </button>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{p.revisionHelp}</p>
      {error && (
        <p role="alert" className="mt-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={p.revisionPlaceholder}
        rows={5}
        maxLength={5000}
        required
        aria-label={p.requestRevision}
        className="mt-3 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
      />
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.revisionFiles}</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{fill(p.revisionFilesHint, { n: MAX_FILES })}</p>
      {files.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-2 rounded-md bg-white px-2.5 py-1.5 text-sm ring-1 ring-border">
              <Paperclip size={14} className="shrink-0 text-gold" aria-hidden />
              <span className="min-w-0 flex-1 truncate text-ink">{f.name}</span>
              <button
                type="button"
                onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))}
                aria-label={t.order.removeFile}
                className="rounded p-0.5 text-muted-foreground hover:text-red-600"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          disabled={files.length >= MAX_FILES}
          onClick={() => input.current?.click()}
          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-sm font-medium text-ink hover:bg-secondary disabled:opacity-50"
        >
          <Paperclip size={14} aria-hidden /> {p.addFiles}
        </button>
        <input
          ref={input}
          type="file"
          multiple
          className="sr-only"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          type="submit"
          disabled={busy}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 rounded-md bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-4 py-2 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60",
          )}
        >
          <Send size={14} aria-hidden /> {busy ? p.sending : p.sendRevision}
        </button>
      </div>
    </form>
  );
}
