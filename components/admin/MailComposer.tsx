"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { Loader2, Paperclip, Send, X } from "lucide-react";
import { adminInput, adminLabel } from "@/components/admin/ui";
import { cn } from "@/lib/utils";
import { leadApi } from "@/lib/adminLeads";
import { MAX_ATTACH_BYTES, fileSize, readFiles, type MailDraft } from "@/lib/adminMail";

/**
 * Write an email from info@eduwrites.com: a new email (with a To field) or a
 * reply (To fixed). Attachments up to 15 MB in total. What you write is
 * saved as a draft while you type (Inbox → Drafts) and the draft is
 * discarded once the email is sent; attachments are not kept in drafts.
 */
export function MailComposer({
  to: fixedTo,
  name,
  subject: initialSubject = "",
  inReplyTo,
  autoFocus,
  draft,
  onDraftSaved,
  onSent,
  onCancel,
}: {
  to?: string;
  name?: string;
  subject?: string;
  inReplyTo?: string;
  autoFocus?: boolean;
  /** Continue a saved draft. */
  draft?: MailDraft;
  onDraftSaved?: () => void;
  onSent: (to: string) => void;
  onCancel?: () => void;
}) {
  const [to, setTo] = useState(fixedTo ?? draft?.to ?? "");
  const [subject, setSubject] = useState(draft?.subject ?? initialSubject);
  const [body, setBody] = useState(draft?.body ?? "");
  const draftId = useRef(draft?.id ?? "");
  // A draft saved from a reply is still sent as a reply.
  const replyTo = inReplyTo || draft?.inReplyTo || undefined;
  const toName = name || draft?.name || undefined;
  const sent = useRef(false);
  const saved = useRef(JSON.stringify([to, subject, body]));
  const [savedAt, setSavedAt] = useState<string | null>(draft ? draft.updatedAt : null);

  // Save as a draft a moment after typing stops (only once there's a message).
  const saveDraft = async () => {
    const key = JSON.stringify([to, subject, body]);
    if (sent.current || key === saved.current || !body.trim()) return;
    try {
      const d = await leadApi<MailDraft>("/api/admin/mail/drafts", {
        method: "POST",
        body: JSON.stringify({ id: draftId.current || undefined, to: to.trim(), name: toName, subject, body, inReplyTo: replyTo }),
      });
      draftId.current = d.id;
      saved.current = key;
      setSavedAt(d.updatedAt);
      onDraftSaved?.();
    } catch {
      /* try again on the next change */
    }
  };
  const latest = useRef(saveDraft);
  latest.current = saveDraft;
  useEffect(() => {
    const t = setTimeout(() => latest.current(), 1200);
    return () => clearTimeout(t);
  }, [to, subject, body]);
  // Closing the composer keeps what was written.
  useEffect(() => () => void latest.current(), []);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const pick = useRef<HTMLInputElement>(null);
  const total = files.reduce((n, f) => n + f.size, 0);

  const send = async () => {
    if (total > MAX_ATTACH_BYTES) return toast.error("Attachments can be 15 MB in total.");
    setBusy(true);
    try {
      const uploads = await readFiles(files);
      await leadApi("/api/admin/mail/send", {
        method: "POST",
        body: JSON.stringify({
          to: to.trim(),
          name: toName,
          subject,
          body,
          inReplyTo: replyTo,
          files: uploads.map(({ name, type, content }) => ({ name, type, content })),
        }),
      });
      toast.success("Email sent");
      sent.current = true;
      if (draftId.current) {
        await leadApi(`/api/admin/mail/drafts?id=${draftId.current}`, { method: "DELETE" }).catch(() => {});
        draftId.current = "";
        onDraftSaved?.();
      }
      saved.current = JSON.stringify([to, subject, ""]);
      setBody("");
      setFiles([]);
      onSent(to.trim().toLowerCase());
    } catch (e: any) {
      toast.error(e?.message || "Couldn't send the email");
    }
    setBusy(false);
  };

  return (
    <div className="space-y-3">
      {fixedTo === undefined && (
        <div>
          <label htmlFor="mc-to" className={adminLabel}>
            To
          </label>
          <input
            id="mc-to"
            type="email"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="name@example.com"
            className={adminInput}
            autoFocus={autoFocus}
          />
        </div>
      )}
      <div>
        <label htmlFor="mc-subject" className={adminLabel}>
          Subject
        </label>
        <input id="mc-subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={adminInput} />
      </div>
      <div>
        <label htmlFor="mc-body" className={adminLabel}>
          Message
        </label>
        <textarea
          id="mc-body"
          rows={7}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          autoFocus={autoFocus && fixedTo !== undefined}
          className={cn(adminInput, "h-auto py-2.5 leading-relaxed")}
        />
      </div>
      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {files.map((f, i) => (
            <li key={i} className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-xs text-ink">
              <Paperclip size={12} />
              <span className="truncate">{f.name}</span>
              <span className="text-muted-foreground">{fileSize(f.size)}</span>
              <button
                onClick={() => setFiles(files.filter((_, j) => j !== i))}
                aria-label={`Remove ${f.name}`}
                className="rounded p-0.5 hover:bg-white"
              >
                <X size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {total > MAX_ATTACH_BYTES && <p className="text-xs text-red-600">Attachments can be 15 MB in total.</p>}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={send}
          disabled={busy || !subject.trim() || !body.trim() || !to.trim()}
          className="inline-flex items-center gap-2 rounded-md bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8] disabled:opacity-50"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />} Send
        </button>
        <button
          onClick={() => pick.current?.click()}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-3.5 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
        >
          <Paperclip size={15} /> Attach files
        </button>
        {onCancel && (
          <button onClick={onCancel} className="px-2 py-2.5 text-sm font-semibold text-muted-foreground hover:text-ink">
            Cancel
          </button>
        )}
        <span className="ml-auto text-right text-xs text-muted-foreground">
          {savedAt && <span className="block">Draft saved</span>}
          From info@eduwrites.com
        </span>
        <input
          ref={pick}
          type="file"
          multiple
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            setFiles([...files, ...Array.from(e.target.files ?? [])].slice(0, 10));
            e.target.value = "";
          }}
        />
      </div>
    </div>
  );
}
