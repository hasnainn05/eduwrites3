"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Hourglass,
  Loader2,
  Mail,
  PackageCheck,
  Play,
  RotateCcw,
  Trash2,
  Upload,
  UserRound,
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
function CopyButton({ text, label = "Copy", className }: { text: string; label?: string; className?: string }) {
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

  useEffect(() => {
    loadAdminOrder(id).then((data) => {
      setOrder(data);
      setWriter(data?.assignedWriter ?? "");
      setLoading(false);
    });
  }, [id]);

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
      if (data?._id) setOrder(data);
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

  const upload = (file: File | null) => {
    if (!file || !order) return;
    const fd = new FormData();
    fd.append("file", file);
    request(
      "upload",
      `/api/orders/${order._id}/deliverables`,
      { method: "POST", body: fd },
      "File delivered to the student",
    );
  };

  const removeFile = (f: FileRef) => {
    if (!order || !f._id || !window.confirm(`Remove “${f.filename}”? The student will no longer see it.`)) return;
    request("upload", `/api/orders/${order._id}/deliverables?file=${f._id}`, { method: "DELETE" }, "File removed");
  };

  const removeOrder = async () => {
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
    const pages = order.wordCount ? Math.max(1, Math.round(order.wordCount / wordsFor(1))) : 0;
    return [
      ["Service", order.orderType === "editing" ? "Editing & Proofreading" : "Writing"],
      ["Type of paper", order.paperType || "—"],
      ["Subject", order.subject || "—"],
      ["Academic level", levelLabel(order.academicLevel)],
      ["Language", LANGUAGES.find((l) => l.value === order.language)?.label ?? order.language ?? "English"],
      ["Length", order.wordCount ? `${order.wordCount.toLocaleString("en-US")} words (~${pages} pages)` : "—"],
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
  const hasDeliverables = (order.deliverables?.length ?? 0) > 0;
  const actions: {
    to: OrderStatus;
    label: string;
    icon: typeof Play;
    style: string;
    done: string;
    disabled?: string;
  }[] = [];
  if (status === "pending")
    actions.push({
      to: "in-progress",
      label: "Start order",
      icon: Play,
      style: "bg-[#3d5afe] text-white hover:bg-[#3246e8]",
      done: "Order started",
    });
  // Deliver: the student is notified and can download the files and ask for a revision.
  if (status === "in-progress" || status === "revision")
    actions.push({
      to: "delivered",
      label: status === "revision" ? "Deliver revision" : "Mark delivered",
      icon: PackageCheck,
      style: "bg-violet-600 text-white hover:bg-violet-700",
      done: status === "revision" ? "Revision delivered" : "Order delivered",
      disabled: hasDeliverables ? undefined : "Upload the finished file first",
    });
  // Complete: closes the order; no more revisions.
  if (status === "delivered")
    actions.push({
      to: "completed",
      label: "Mark completed",
      icon: CheckCircle2,
      style: "bg-emerald-600 text-white hover:bg-emerald-700",
      done: "Order completed",
    });
  if (status === "delivered" || status === "completed" || status === "cancelled")
    actions.push({
      to: "in-progress",
      label: "Reopen",
      icon: RotateCcw,
      style: "border border-border bg-white text-ink hover:bg-secondary",
      done: "Order reopened",
    });
  if (isOpen(order))
    actions.push({
      to: "cancelled",
      label: "Cancel",
      icon: XCircle,
      style: "border border-red-200 bg-white text-red-600 hover:bg-red-50",
      done: "Order cancelled",
    });

  const instructions = instructionsOf(order);

  // Everything a writer needs, in one block (no student name, email or price).
  const copyText = [
    `Order ${orderNo(order._id)}`,
    `Topic: ${topicOf(order) || "—"}`,
    ...details.filter(([k]) => k !== "Ordered").map(([k, v]) => `${k}: ${v}`),
    `Deadline: ${formatDue(order.deadline)}`,
    "",
    "Instructions:",
    instructions || "No instructions given.",
    ...(order.attachments?.length
      ? ["", `Files from the student: ${order.attachments.map((f) => f.filename).join(", ")}`]
      : []),
  ].join("\n");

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
            Order {orderNo(order._id)} · {order.subject} · {levelLabel(order.academicLevel)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={copyText} label="Copy order details" className="px-4 py-2.5 text-sm" />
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
              disabled={saving !== null}
              onClick={removeOrder}
              className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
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
          <Section title="Brief">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Topic</p>
              {topicOf(order) && <CopyButton text={topicOf(order)} />}
            </div>
            <p className="mt-1 font-serif text-xl font-medium text-ink">{topicOf(order) || "—"}</p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Instructions</p>
              {instructions && <CopyButton text={instructions} />}
            </div>
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-ink">
              {instructions || "No instructions given."}
            </p>
          </Section>

          <Section title="Order details">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {details.map(([k, v]) => (
                <div key={k} className="border-b border-dashed border-border pb-3">
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Student's files">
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

          <Section
            title="Delivered files"
            action={
              <span className="text-xs text-muted-foreground">
                {status === "revision"
                  ? "Upload the new version, then click Deliver revision"
                  : "The student downloads these from their profile"}
              </span>
            }
          >
            {order.deliverables?.length ? (
              <ul className="mb-3 space-y-2">
                {order.deliverables.map((f, i) => (
                  <FileRow key={f._id ?? i} f={f} onRemove={() => removeFile(f)} />
                ))}
              </ul>
            ) : (
              <p className="mb-3 text-sm text-muted-foreground">Nothing delivered yet.</p>
            )}
            <label
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border px-4 py-6 text-center transition-colors hover:border-[#3d5afe] hover:bg-[#eceeff]/50",
                saving === "upload" && "pointer-events-none opacity-60",
              )}
            >
              {saving === "upload" ? (
                <Loader2 size={20} className="animate-spin text-[#3d5afe]" />
              ) : (
                <Upload size={20} className="text-[#3d5afe]" />
              )}
              <span className="text-sm font-semibold text-ink">
                {saving === "upload" ? "Uploading…" : "Upload finished file"}
              </span>
              <span className="text-xs text-muted-foreground">Word, PDF or any document, up to 25 MB</span>
              <input
                type="file"
                className="sr-only"
                onChange={(e) => {
                  upload(e.target.files?.[0] ?? null);
                  e.target.value = "";
                }}
              />
            </label>
          </Section>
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
