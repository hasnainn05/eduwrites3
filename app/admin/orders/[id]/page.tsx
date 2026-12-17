"use client";

import { lastDeliveryAt, revisionDays, revisionUntil } from "@/lib/revisionWindow";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { useAdminActivity } from "@/components/admin/AdminActivity";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Landmark,
  Download,
  FileText,
  Hourglass,
  Loader2,
  Mail,
  MessageSquareText,
  PackageCheck,
  Paperclip,
  Play,
  RotateCcw,
  Trash2,
  Upload,
  UserRound,
  X,
  XCircle,
} from "lucide-react";
import { Badge, EmptyState, Panel, adminInput } from "@/components/admin/ui";
import { useNow } from "@/components/admin/orderBits";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn, getAvatar } from "@/lib/utils";
import { LANGUAGES, formatMoney, wordsFor } from "@/lib/orderPricing";
import { loadWriters, type Writer } from "@/lib/adminWriters";
import {
  STATUS_META,
  citationLabel,
  formatDue,
  instructionsOf,
  isOpen,
  levelLabel,
  receiptToCheck,
  loadAdminOrder,
  orderNo,
  tierLabel,
  topicOf,
  type AdminOrder,
  type FileRef,
  type OrderStatus,
} from "@/lib/adminOrders";

function Countdown({ deadline }: { deadline: string }) {
  const now = useNow(1000);
  const ms = new Date(deadline).getTime() - now;
  const overdue = ms < 0;
  const s = Math.floor(Math.abs(ms) / 1000);
  const parts = [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor((s % 86400) / 3600)],
    ["Min", Math.floor((s % 3600) / 60)],
    ["Sec", s % 60],
  ] as const;
  const urgent = !overdue && ms < 24 * 3_600_000;
  return (
    <div>
      <p
        className={cn(
          "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide",
          overdue ? "text-red-600" : urgent ? "text-amber-600" : "text-muted-foreground",
        )}
      >
        <Hourglass size={13} /> {overdue ? "Overdue by" : "Time left"}
      </p>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {parts.map(([label, v]) => (
          <div
            key={label}
            className={cn(
              "rounded-lg py-2 text-center ring-1",
              overdue
                ? "bg-red-50 ring-red-200"
                : urgent
                  ? "bg-amber-50 ring-amber-200"
                  : "bg-secondary/70 ring-border",
            )}
          >
            <p
              className={cn(
                "font-serif text-2xl font-medium leading-none tabular-nums",
                overdue ? "text-red-600" : "text-ink",
              )}
            >
              {String(v).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">Due {formatDue(deadline)}</p>
    </div>
  );
}

function FileRow({ f, onRemove }: { f: FileRef; onRemove?: () => void }) {
  return (
    <li className="flex items-center gap-3 rounded-lg border border-border px-3 py-2.5">
      <FileText size={16} className="shrink-0 text-[#3d5afe]" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink">{f.filename}</p>
        {f.uploadedAt && <p className="text-xs text-muted-foreground">Uploaded {formatDue(f.uploadedAt)}</p>}
      </div>
      <a
        href={f.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-secondary"
      >
        <Download size={13} /> Download
      </a>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${f.filename}`}
          className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={15} />
        </button>
      )}
    </li>
  );
}

/** Copy text to the clipboard, with a short "Copied" confirmation. */
// "Delete order" is switched off for now (the button shows but can't be
// clicked), so an order isn't deleted by mistake. Set to true to turn it on.
const DELETE_ORDER_ENABLED = false;

function CopyButton({
  text,
  label = "Copy",
  className,
  iconOnly,
}: {
  text: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
}) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers: fall back to a hidden textarea.
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1800);
  };
  if (iconOnly)
    return (
      <button
        type="button"
        onClick={copy}
        title={`Copy "${text.length > 60 ? `${text.slice(0, 60)}…` : text}"`}
        aria-label="Copy"
        className={cn("shrink-0 rounded p-1 text-muted-foreground hover:bg-secondary hover:text-ink", className)}
      >
        {done ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
      </button>
    );
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-white px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-secondary",
        className,
      )}
    >
      {done ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
      {done ? "Copied" : label}
    </button>
  );
}

function Section({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Panel>
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <h2 className="font-semibold text-ink">{title}</h2>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </Panel>
  );
}

// Same limits as the server (lib/orders.ts).
const MAX_DELIVERY_FILES = 10;
const MAX_FILE_MB = 25;
const MAX_MESSAGE = 5000;
const MAX_TOTAL_MB = 95;

const sizeLabel = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/**
 * "Deliver order": pick one or more files, write a message, then send it all
 * with one click. The order becomes Delivered and the student gets the files,
 * the message, a notification and an email.
 */
function DeliverPanel({
  order,
  busy,
  onDeliver,
}: {
  order: AdminOrder;
  busy: boolean;
  onDeliver: (files: File[], message: string) => Promise<boolean>;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const status = order.status;
  const closed = status === "completed" || status === "cancelled" || status === "unpaid";
  const hasDelivered = (order.deliverables?.length ?? 0) > 0;
  const label =
    status === "revision" ? "Deliver revision now" : status === "delivered" ? "Send to the student now" : "Deliver order now";

  const add = (list: FileList | null) => {
    if (!list) return;
    const picked = Array.from(list);
    const tooBig = picked.filter((f) => f.size > MAX_FILE_MB * 1024 * 1024);
    if (tooBig.length) toast.error(`Files must be ${MAX_FILE_MB} MB or smaller: ${tooBig.map((f) => f.name).join(", ")}`);
    setFiles((cur) => {
      const next = [...cur];
      for (const f of picked) {
        if (f.size > MAX_FILE_MB * 1024 * 1024) continue;
        if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
      }
      if (next.length > MAX_DELIVERY_FILES) toast.error(`You can send up to ${MAX_DELIVERY_FILES} files at once.`);
      return next.slice(0, MAX_DELIVERY_FILES);
    });
  };

  const total = files.reduce((n, f) => n + f.size, 0);
  const problem = closed
    ? status === "unpaid"
      ? "This order isn't paid yet."
      : `This order is ${status}. Reopen it to deliver again.`
    : files.length === 0 && !(hasDelivered && message.trim())
      ? "Choose at least one file"
      : total > MAX_TOTAL_MB * 1024 * 1024
        ? `Files together must be ${MAX_TOTAL_MB} MB or smaller`
        : undefined;

  const submit = async () => {
    if (problem) return;
    if (await onDeliver(files, message.trim())) {
      setFiles([]);
      setMessage("");
    }
  };

  return (
    <Section
      title={status === "revision" ? "Deliver the revision" : status === "delivered" ? "Send more files" : "Deliver order"}
      action={<span className="text-xs text-muted-foreground">The student gets the files, your message and an email</span>}
    >
      {status === "unpaid" ? (
        <p className="text-sm text-muted-foreground">
          This order is <strong>waiting for payment</strong>. You can deliver it once the student has paid (or you mark
          it as paid).
        </p>
      ) : closed ? (
        <p className="text-sm text-muted-foreground">
          This order is {STATUS_META[status].label.toLowerCase()}. Click <strong>Reopen</strong> above to deliver again.
        </p>
      ) : (
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Files ({files.length}/{MAX_DELIVERY_FILES})
            </p>
            {files.length > 0 && (
              <ul className="mt-2 space-y-2">
                {files.map((f, i) => (
                  <li key={`${f.name}-${f.size}-${i}`} className="flex items-center gap-3 rounded-lg border border-border px-3 py-2">
                    <Paperclip size={15} className="shrink-0 text-[#3d5afe]" />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{f.name}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{sizeLabel(f.size)}</span>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))}
                      aria-label={`Remove ${f.name}`}
                      className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                    >
                      <X size={15} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {files.length < MAX_DELIVERY_FILES && (
              <button
                type="button"
                disabled={busy}
                onClick={() => input.current?.click()}
                className="mt-2 flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border px-4 py-5 text-center transition-colors hover:border-[#3d5afe] hover:bg-[#eceeff]/50 disabled:opacity-60"
              >
                <Upload size={20} className="text-[#3d5afe]" />
                <span className="text-sm font-semibold text-ink">{files.length ? "Add more files" : "Choose files"}</span>
                <span className="text-xs text-muted-foreground">
                  One or more files · Word, PDF, Excel, SPSS output or any document · up to {MAX_FILE_MB} MB each
                </span>
              </button>
            )}
            <input
              ref={input}
              type="file"
              multiple
              className="sr-only"
              tabIndex={-1}
              onChange={(e) => {
                add(e.target.files);
                e.target.value = "";
              }}
            />
          </div>

          <div>
            <label htmlFor="delivery-message" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Message to the student <span className="font-normal normal-case">(optional)</span>
            </label>
            <textarea
              id="delivery-message"
              value={message}
              maxLength={MAX_MESSAGE}
              disabled={busy}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder="e.g. Here is your finished paper. The results chapter is in the second file. Let us know if you need any changes."
              className={cn(adminInput, "mt-2 h-auto resize-y py-2.5 leading-relaxed")}
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              {problem && files.length === 0 && !closed
                ? hasDelivered
                  ? "Choose files, or write a message to send on its own."
                  : "Choose the finished file(s) to deliver."
                : problem ?? `The order will be marked Delivered and the student emailed.`}
            </p>
            <button
              type="button"
              disabled={busy || !!problem}
              onClick={submit}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-50"
            >
              {busy ? <Loader2 size={15} className="animate-spin" /> : <PackageCheck size={15} />}
              {busy ? "Delivering…" : label}
            </button>
          </div>
        </div>
      )}
    </Section>
  );
}

export default function AdminOrderDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const canDelete = useAdminAccount().account?.role === "super_admin";
  const [order, setOrder] = useState<AdminOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [writer, setWriter] = useState("");
  const [writerList, setWriterList] = useState<Writer[]>([]);

  useEffect(() => {
    loadWriters().then(setWriterList);
  }, []);

  // Load the order, and reload it whenever an order changes (live refresh).
  // The writer picker keeps an unsaved choice.
  const activity = useAdminActivity();
  const savedWriter = useRef<string | null>(null);
  useEffect(() => {
    loadAdminOrder(id).then((data) => {
      if (!data && savedWriter.current !== null) return; // keep showing it if a refresh fails
      setOrder(data);
      const next = data?.assignedWriter ?? "";
      setWriter((cur) => (savedWriter.current === null || cur === savedWriter.current ? next : cur));
      savedWriter.current = next;
      setLoading(false);
    });
  }, [id, activity]);

  /**
   * Call an order API. On success the returned order replaces the one shown
   * (when the response is an order) and `done` is shown as a toast.
   */
  const request = async (key: string, url: string, init: RequestInit, done: string) => {
    setSaving(key);
    try {
      const res = await fetch(url, { credentials: "include", ...init });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Something went wrong");
      if (data?._id) {
        setOrder(data);
        savedWriter.current = data.assignedWriter ?? "";
      }
      toast.success(done);
      return true;
    } catch (e: any) {
      toast.error(e?.message || "Something went wrong");
      return false;
    } finally {
      setSaving(null);
    }
  };

  const json = (method: string, body: unknown): RequestInit => ({
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const save = (patch: Partial<AdminOrder>, key: string, message: string) =>
    order && request(key, `/api/orders/${order._id}`, json("PATCH", patch), message);

  const deliver = async (files: File[], message: string) => {
    if (!order) return false;
    const fd = new FormData();
    fd.append("message", message);
    for (const f of files) fd.append("file", f);
    const revision = order.status === "revision";
    return request(
      "deliver",
      `/api/orders/${order._id}/deliveries`,
      { method: "POST", body: fd },
      revision ? "Revision delivered. The student has been emailed." : "Order delivered. The student has been emailed.",
    );
  };

  const removeFile = (f: FileRef) => {
    if (!order || !f._id || !window.confirm(`Remove “${f.filename}”? The student will no longer see it.`)) return;
    request("upload", `/api/orders/${order._id}/deliverables?file=${f._id}`, { method: "DELETE" }, "File removed");
  };

  const removeOrder = async () => {
    if (!DELETE_ORDER_ENABLED) return;
    if (!order) return;
    const ok = window.confirm(
      `Delete order ${orderNo(order._id)}?\n\nIt moves to "Deleted orders" and is removed for good, with all its files, after 3 days. You can restore it until then.`,
    );
    if (!ok) return;
    if (
      await request(
        "delete",
        `/api/orders/${order._id}`,
        { method: "DELETE" },
        `Order ${orderNo(order._id)} moved to Deleted orders`,
      )
    ) {
      router.push("/admin/orders/deleted");
    }
  };

  const restore = () =>
    order &&
    request(
      "restore",
      `/api/orders/${order._id}`,
      json("POST", { action: "restore" }),
      `Order ${orderNo(order._id)} restored`,
    );

  const details = useMemo(() => {
    if (!order) return [];
    // Show what the student chose on the order form: pages and line spacing
    // (from the brief, "Length: 14 pages (5,775 words, 1.5 line spacing)").
    const pages = order.wordCount ? Math.max(1, Math.round(order.wordCount / wordsFor(1))) : 0;
    const asked = (order.description || "").match(/Length:\s*(\d+)\s*pages?\s*\([\d,]+ words,\s*(?:\w+ \()?([\d.]+)\)? line spacing\)/i);
    const words = order.wordCount ? `${order.wordCount.toLocaleString("en-US")} words` : "";
    const length = asked
      ? `${asked[1]} page${asked[1] === "1" ? "" : "s"} · ${asked[2]} line spacing${words ? ` (${words})` : ""}`
      : words
        ? `${words} (~${pages} pages)`
        : "—";
    return [
      ["Topic", topicOf(order) || "—"],
      ["Service", order.orderType === "editing" ? "Editing & Proofreading" : "Writing"],
      ["Type of paper", order.paperType || "—"],
      ["Subject", order.subject || "—"],
      ["Specific field", order.subjectDetail || "—"],
      ["Academic level", levelLabel(order.academicLevel)],
      ["Language", LANGUAGES.find((l) => l.value === order.language)?.label ?? order.language ?? "English"],
      ["Length", length],
      ["References", order.references ? String(order.references) : "Writer decides"],
      ["Citation style", citationLabel(order.citationStyle)],
      ["Writer tier", tierLabel(order.writerTier)],
      ["Ordered", order.createdAt ? formatDue(order.createdAt) : "—"],
    ];
  }, [order]);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-6">
        <Panel>
          <EmptyState
            icon={FileText}
            title="Order not found"
            description="It may have been deleted, or the link is wrong."
            action={
              <Link href="/admin/orders" className="text-sm font-semibold text-[#3d5afe] hover:underline">
                Back to orders
              </Link>
            }
          />
        </Panel>
      </div>
    );
  }

  const status = order.status;
  const actions: {
    to: OrderStatus;
    label: string;
    icon: typeof Play;
    style: string;
    done: string;
    disabled?: string;
  }[] = [];
  // Bank transfer: confirm the payment first (in the Price panel).
  if (status === "pending" && !receiptToCheck(order))
    actions.push({
      to: "in-progress",
      label: "Start order",
      icon: Play,
      style: "bg-[#3d5afe] text-white hover:bg-[#3246e8]",
      done: "Order started",
    });
  // Delivering happens in the "Deliver order" panel (files + message).
  // Complete: closes the order; no more revisions.
  if (status === "delivered")
    actions.push({
      to: "completed",
      label: "Mark completed",
      icon: CheckCircle2,
      style: "bg-emerald-600 text-white hover:bg-emerald-700",
      done: "Order completed. The student has been emailed.",
    });
  // A cancelled order that was never paid stays closed (reopening would skip payment).
  if (status === "delivered" || status === "completed" || (status === "cancelled" && order.payment))
    actions.push({
      to: "in-progress",
      label: "Reopen",
      icon: RotateCcw,
      style: "border border-border bg-white text-ink hover:bg-secondary",
      done: "Order reopened",
    });
  if (isOpen(order) || status === "unpaid")
    actions.push({
      to: "cancelled",
      label: "Cancel",
      icon: XCircle,
      style: "border border-red-200 bg-white text-red-600 hover:bg-red-50",
      done: "Order cancelled",
    });

  const markPaid = () => {
    if (!order) return;
    const bank = receiptToCheck(order);
    const ok = window.confirm(
      bank
        ? `Confirm the bank transfer for order ${orderNo(order._id)} (${formatMoney(order.budget || 0, order.currency)}) and start the order?\n\nOnly if the money is in your account. The order moves to Active and the student is emailed that the payment is confirmed.`
        : `Mark order ${orderNo(order._id)} as paid (${formatMoney(order.budget || 0, order.currency)})?\n\nOnly do this if you received the payment another way. The order moves to Active and the student gets the order confirmation email.`,
    );
    if (ok) request("paid", `/api/orders/${order._id}/payment`, json("POST", { action: "mark-paid" }), bank ? "Payment confirmed. The order is now active." : "Marked as paid. The order is now active.");
  };

  const rejectReceipt = () => {
    if (!order) return;
    const reason = window.prompt(
      `Reject the bank transfer receipt for order ${orderNo(order._id)}?\n\nThe order goes back to Awaiting payment and the student is emailed to check the transfer and send the receipt again (or pay by card).\n\nOptional note to the student:`,
      "",
    );
    if (reason === null) return;
    request("reject", `/api/orders/${order._id}/payment`, json("POST", { action: "reject-receipt", reason }), "Receipt rejected. The student has been emailed.");
  };

  const instructions = instructionsOf(order);
  const revisionEnds = revisionUntil(lastDeliveryAt(order.deliveries), order.wordCount);

  // Copy texts: field name and value, so they can be pasted to a writer as is
  // (no student name, email or price).
  const detailLines = details.filter(([k]) => k !== "Ordered").map(([k, v]) => `${k}: ${v}`);
  const detailsText = [...detailLines, `Deadline: ${formatDue(order.deadline)}`].join("\n");
  const instructionsText = `Instructions:\n${instructions || "No instructions given."}`;
  const filesText = order.attachments?.length
    ? `Files from the student:\n${order.attachments.map((f) => `- ${f.filename}`).join("\n")}`
    : "";
  // Everything a writer needs, in one block.
  const copyText = [`Order ${orderNo(order._id)}`, detailsText, "", instructionsText, ...(filesText ? ["", filesText] : [])].join("\n");

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink"
      >
        <ArrowLeft size={15} /> All orders
      </Link>

      {order.deletedAt && (
        <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong>This order is in Deleted orders.</strong> It will be removed for good, with all its files, on{" "}
            {order.purgeAt ? formatDue(order.purgeAt) : "—"}.
          </p>
          {canDelete && (
            <button
              disabled={saving !== null}
              onClick={restore}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-red-200 bg-white px-3.5 py-2 font-semibold text-ink hover:bg-secondary disabled:opacity-60"
            >
              {saving === "restore" ? <Loader2 size={15} className="animate-spin" /> : <RotateCcw size={15} />}
              Restore order
            </button>
          )}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{order.paperType || order.service || "Order"}</h1>
            <Badge tone={STATUS_META[status].tone}>{STATUS_META[status].label}</Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Order {orderNo(order._id)} · {order.subject}
            {order.subjectDetail ? ` (${order.subjectDetail})` : ""} · {levelLabel(order.academicLevel)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={copyText} label="Copy order details" className="px-4 py-2.5 text-sm" />
          {status === "unpaid" && (
            <button
              disabled={saving !== null}
              onClick={markPaid}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-secondary disabled:opacity-60"
            >
              {saving === "paid" ? <Loader2 size={15} className="animate-spin" /> : <CreditCard size={15} />}
              Mark as paid
            </button>
          )}
          {actions.map((a) => (
            <button
              key={a.to + a.label}
              disabled={saving !== null || !!a.disabled}
              title={a.disabled}
              onClick={() => save({ status: a.to }, a.to, a.done)}
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60",
                a.style,
              )}
            >
              {saving === a.to ? <Loader2 size={15} className="animate-spin" /> : <a.icon size={15} />}
              {a.label}
            </button>
          ))}
          {canDelete && !order.deletedAt && (
            <button
              disabled={saving !== null || !DELETE_ORDER_ENABLED}
              onClick={removeOrder}
              title={DELETE_ORDER_ENABLED ? undefined : "Deleting orders is switched off for now, so nothing is deleted by mistake"}
              className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white"
            >
              {saving === "delete" ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
              Delete order
            </button>
          )}
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* Main column */}
        <div className="min-w-0 space-y-5">
          <Section title="Order details" action={<CopyButton text={detailsText} />}>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {details.map(([k, v]) => (
                <div
                  key={k}
                  className={cn("flex items-start justify-between gap-2 border-b border-dashed border-border pb-3", k === "Topic" && "sm:col-span-2")}
                >
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{k}</dt>
                    <dd className={cn("mt-0.5 break-words text-ink", k === "Topic" ? "font-serif text-lg font-medium" : "text-sm font-medium")}>
                      {v}
                    </dd>
                  </div>
                  {v !== "—" && <CopyButton iconOnly text={`${k}: ${v}`} />}
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Instructions" action={instructions ? <CopyButton text={instructionsText} /> : undefined}>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink">{instructions || "No instructions given."}</p>
          </Section>

          <Section title="Student's files" action={filesText ? <CopyButton text={filesText} /> : undefined}>
            {order.attachments?.length ? (
              <ul className="space-y-2">
                {order.attachments.map((f, i) => (
                  <FileRow key={i} f={f} />
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">The student didn&apos;t attach any files.</p>
            )}
          </Section>

          {(order.revisions?.length ?? 0) > 0 && (
            <Section
              title={`Revision requests (${order.revisions!.length})`}
              action={
                status === "revision" ? <Badge tone="revision">Waiting for a new version</Badge> : undefined
              }
            >
              <ol className="space-y-4">
                {[...order.revisions!].reverse().map((r, i) => (
                  <li
                    key={r._id}
                    className={cn(
                      "rounded-lg border p-4",
                      i === 0 && status === "revision" ? "border-orange-200 bg-orange-50/60" : "border-border",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {i === 0 ? "Latest request" : "Earlier request"} · {formatDue(r.createdAt)}
                      </p>
                      <CopyButton text={r.message} />
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink">{r.message}</p>
                    {r.files.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {r.files.map((f, j) => (
                          <FileRow key={f._id ?? j} f={f} />
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </Section>
          )}

          <DeliverPanel order={order} busy={saving === "deliver"} onDeliver={deliver} />

          {(order.deliveries?.length ?? 0) > 0 && (
            <Section
              title={`Sent to the student (${order.deliveries!.length})`}
              action={<span className="text-xs text-muted-foreground">The student downloads these from their profile</span>}
            >
              <ol className="space-y-4">
                {[...order.deliveries!].reverse().map((d, i) => (
                  <li key={d._id} className={cn("rounded-lg border p-4", i === 0 ? "border-violet-200 bg-violet-50/40" : "border-border")}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {i === 0 ? "Latest delivery" : "Earlier delivery"} · {formatDue(d.createdAt)}
                    </p>
                    {d.message && (
                      <div className="mt-2 flex gap-2 text-sm leading-relaxed text-ink">
                        <MessageSquareText size={15} className="mt-0.5 shrink-0 text-violet-600" />
                        <p className="whitespace-pre-wrap">{d.message}</p>
                      </div>
                    )}
                    {d.files.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {d.files.map((f, j) => (
                          <FileRow key={f._id ?? j} f={f} onRemove={canDelete ? () => removeFile(f) : undefined} />
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </Section>
          )}
        </div>

        {/* Side column */}
        <aside className="space-y-5 lg:sticky lg:top-24">
          <Panel className="p-5">
            {status === "pending" || status === "in-progress" ? (
              <Countdown deadline={order.deadline} />
            ) : (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deadline</p>
                <p className="mt-1 font-serif text-xl font-medium text-ink">{formatDue(order.deadline)}</p>
              </div>
            )}
            {status === "delivered" && revisionEnds && (
              <p className="mt-4 rounded-lg bg-violet-50 px-3 py-2.5 text-sm leading-relaxed text-violet-900 ring-1 ring-inset ring-violet-200">
                Free revisions until <strong>{formatDue(revisionEnds)}</strong> ({revisionDays(order.wordCount)} days after the
                latest delivery). With no revision request, the order is marked completed automatically and the student is
                emailed.
              </p>
            )}
          </Panel>

          <Panel className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Customer</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2bc0ff] to-[#3d5afe] text-sm font-semibold text-white">
                {order.fullName ? getAvatar(order.fullName) : <UserRound size={18} />}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{order.fullName || "—"}</p>
                <p className="truncate text-sm text-muted-foreground">{order.email}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {order.email && (
                <a
                  href={`mailto:${order.email}?subject=${encodeURIComponent(`Your order ${orderNo(order._id)}`)}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm font-semibold text-ink hover:bg-secondary"
                >
                  <Mail size={15} /> Email
                </a>
              )}
              {order.whatsapp && (
                <a
                  href={`https://wa.me/${order.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#25D366] px-3 py-2 text-sm font-semibold text-white hover:bg-[#1fb857]"
                >
                  <WhatsAppIcon size={15} className="!text-white" /> WhatsApp
                </a>
              )}
            </div>
          </Panel>

          <Panel className="p-5">
            <div className="flex items-baseline justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Price</p>
              <span className="text-xs text-muted-foreground">{tierLabel(order.writerTier)} writer</span>
            </div>
            <p className="mt-1 font-serif text-3xl font-medium text-ink tabular-nums">
              {formatMoney(order.budget || 0, order.currency)}
            </p>
            {order.payment ? (
              <div className="mt-3 rounded-lg bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800 ring-1 ring-inset ring-emerald-200">
                <p className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 size={15} /> Paid {formatMoney(order.payment.amount, order.payment.currency)}
                </p>
                <p className="mt-0.5 text-xs">
                  {formatDue(order.payment.paidAt)} ·{" "}
                  {order.payment.method === "manual"
                    ? "marked paid by the team"
                    : order.payment.method === "bank_transfer"
                      ? "bank transfer, confirmed by the team"
                      : "card payment (Stripe)"}
                </p>
                {order.payment.stripePaymentIntent && (
                  <a
                    href={`https://dashboard.stripe.com/payments/${order.payment.stripePaymentIntent}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold underline"
                  >
                    View in Stripe
                  </a>
                )}
              </div>
            ) : receiptToCheck(order) ? (
              <div className="mt-3 rounded-lg bg-amber-50 px-3 py-3 text-sm text-amber-900 ring-1 ring-inset ring-amber-200">
                <p className="flex items-center gap-1.5 font-semibold">
                  <Landmark size={15} /> Bank transfer: check the receipt
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  Sent {order.receiptAt ? formatDue(order.receiptAt) : ""}. Check that{" "}
                  <strong>{formatMoney(order.budget || 0, order.currency)}</strong>
                  {order.currency === "USD" ? " (sent in £ at that day's rate, to your GBP account)" : ""} with reference{" "}
                  <strong>{orderNo(order._id)}</strong> arrived in your bank account, then confirm.
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    disabled={saving !== null}
                    onClick={markPaid}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                  >
                    {saving === "paid" ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                    Confirm payment &amp; start
                  </button>
                  <button
                    disabled={saving !== null}
                    onClick={rejectReceipt}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-amber-300 bg-white px-3 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-60"
                  >
                    {saving === "reject" ? <Loader2 size={14} className="animate-spin" /> : <XCircle size={14} />}
                    Reject receipt
                  </button>
                </div>
              </div>
            ) : status === "unpaid" ? (
              <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2.5 text-sm text-slate-700 ring-1 ring-inset ring-slate-200">
                <strong>Not paid yet.</strong>{" "}
                {order.paymentChoice === "bank_transfer"
                  ? "The student chose bank transfer; waiting for their receipt."
                  : "The student can pay from their profile."}{" "}
                Unpaid orders are cancelled after 7 days.
              </p>
            ) : null}
            {(order.receipts?.length ?? 0) > 0 && (
              <div className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Payment receipt{order.receipts!.length > 1 ? "s" : ""}
                </p>
                <ul className="mt-2 space-y-2">
                  {order.receipts!.map((f, i) => (
                    <FileRow key={f._id ?? i} f={f} />
                  ))}
                </ul>
              </div>
            )}
          </Panel>

          <Panel className="p-5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="assign-writer"
                className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
              >
                Assigned writer
              </label>
              <Link href="/admin/writers" className="text-xs font-semibold text-[#3d5afe] hover:underline">
                Manage writers
              </Link>
            </div>
            <select
              id="assign-writer"
              value={writer}
              onChange={(e) => setWriter(e.target.value)}
              className={cn(adminInput, "select-chevron mt-2")}
            >
              <option value="">Unassigned</option>
              {/* Keep a writer who was assigned earlier but has since been removed. */}
              {order.assignedWriter && !writerList.some((w) => w.name === order.assignedWriter) && (
                <option value={order.assignedWriter}>{order.assignedWriter}</option>
              )}
              {writerList
                .filter((w) => w.active || w.name === order.assignedWriter)
                .map((w) => (
                  <option key={w._id} value={w.name}>
                    {w.name}
                    {w.degree ? ` — ${w.degree.replace(/^PhD,\s*/, "")}` : ""}
                  </option>
                ))}
            </select>
            <button
              disabled={saving !== null || writer === (order.assignedWriter ?? "")}
              onClick={() =>
                save({ assignedWriter: writer }, "writer", writer ? `Assigned to ${writer}` : "Writer removed")
              }
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#3d5afe] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8] disabled:opacity-50"
            >
              {saving === "writer" && <Loader2 size={15} className="animate-spin" />}
              Save writer
            </button>
          </Panel>
        </aside>
      </div>
    </div>
  );
}
