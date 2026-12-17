// Shared order data for the admin panel: the order shape the admin pages
// use, small display helpers, and loaders for the admin order APIs.

import { LEVELS, WRITER_TIERS, CITATION_STYLES } from "@/lib/orderPricing";

export type OrderStatus = "unpaid" | "pending" | "in-progress" | "delivered" | "revision" | "completed" | "cancelled";

export interface FileRef {
  _id?: string;
  url: string;
  filename: string;
  public_id?: string;
  uploadedAt?: string;
}

export interface AdminOrder {
  _id: string;
  fullName?: string;
  email?: string;
  whatsapp?: string;
  service?: string;
  /** "writing" or "editing" (Editing & Proofreading). */
  orderType?: string;
  /** Currency the student saw: "USD", "EUR" or "GBP" (same amount either way). */
  currency?: string;
  paperType?: string;
  academicLevel?: string;
  language?: string;
  subject?: string;
  /** The student's specific field or research area (optional). */
  subjectDetail?: string;
  wordCount?: number;
  references?: number;
  citationStyle?: string;
  writerTier?: string;
  assignedWriter?: string;
  deadline: string;
  budget?: number;
  description?: string;
  attachments?: FileRef[];
  deliverables?: FileRef[];
  /** What the team sent, oldest first: a message and files each time. */
  deliveries?: { _id: string; message: string; createdAt: string; files: FileRef[] }[];
  /** The student's revision requests, oldest first. */
  revisions?: { _id: string; message: string; createdAt: string; files: FileRef[] }[];
  status: OrderStatus;
  /** Set once paid (by Stripe, or marked paid by the team). */
  payment?: { paidAt: string; amount: number; currency: string; method: string; stripePaymentIntent?: string };
  /** "card" or "bank_transfer" (the student's choice). */
  paymentChoice?: string;
  /** When the bank transfer receipt was sent, and the receipt files. */
  receiptAt?: string;
  receipts?: FileRef[];
  createdAt?: string;
  updatedAt?: string;
  /** Set while the order is in "Deleted orders". */
  deletedAt?: string;
  deletedBy?: string;
  /** When it will be removed for good. */
  purgeAt?: string;
}

export const STATUS_META: Record<OrderStatus, { label: string; tone: OrderStatus }> = {
  unpaid: { label: "Awaiting payment", tone: "unpaid" },
  pending: { label: "Pending", tone: "pending" },
  "in-progress": { label: "Active", tone: "in-progress" },
  delivered: { label: "Delivered", tone: "delivered" },
  revision: { label: "Revision requested", tone: "revision" },
  completed: { label: "Completed", tone: "completed" },
  cancelled: { label: "Cancelled", tone: "cancelled" },
};

export const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;
export const levelLabel = (v?: string) => LEVELS.find((l) => l.value === v)?.label ?? v ?? "—";
export const tierLabel = (v?: string) => WRITER_TIERS.find((t) => t.value === v)?.label ?? "Best available";
export const citationLabel = (v?: string) => CITATION_STYLES.find((c) => c.value === v)?.label ?? "Writer decides";
/** Has the student paid? (Orders from before payments count as paid once started.) */
export const isPaid = (o: AdminOrder) =>
  Boolean(o.payment) || !["unpaid", "pending", "cancelled"].includes(o.status);
/** What the order brought in: the amount paid, else its price. */
export const paidAmount = (o: AdminOrder) => o.payment?.amount ?? o.budget ?? 0;
/** Paid by bank transfer, receipt sent, payment not confirmed yet. */
export const receiptToCheck = (o: AdminOrder) =>
  o.status === "pending" && o.paymentChoice === "bank_transfer" && !o.payment;
/** Active = paid and being worked on. */
export const isActive = (o: AdminOrder) => o.status === "in-progress";
/** Open = still to be delivered (pending, in progress, or a requested revision). */
export const isOpen = (o: AdminOrder) => o.status === "pending" || o.status === "in-progress" || o.status === "revision";

/** "Topic: …" is the first line of the description the order form builds. */
export function topicOf(o: AdminOrder) {
  const line = o.description?.split("\n").find((l) => l.startsWith("Topic:"));
  return line ? line.replace(/^Topic:\s*/, "").trim() : "";
}

// The order form writes the choices it already stores as fields ("Topic:",
// "Length:", …) at the top of the description, then a blank line, then the
// student's own instructions.
const BRIEF_FIELD = /^(Topic|Order type|Length|References|Citation style|Writer tier):/;

/** The student's own instructions: the description without the order form's field lines. */
export function instructionsOf(o: AdminOrder) {
  const lines = (o.description ?? "").split("\n");
  const start = lines.findIndex((l) => l.startsWith("Topic:"));
  if (start < 0) {
    const d = o.description ?? "";
    const i = d.indexOf("\n\n");
    return (i >= 0 ? d.slice(i + 2) : d).trim();
  }
  let i = start;
  while (i < lines.length && (BRIEF_FIELD.test(lines[i]) || !lines[i].trim())) i++;
  return lines.slice(i).join("\n").trim();
}

/** "in 2d 4h", "in 5h", "3h overdue". */
export function timeLeft(deadline: string, now = Date.now()) {
  const ms = new Date(deadline).getTime() - now;
  const abs = Math.abs(ms);
  const d = Math.floor(abs / 86_400_000);
  const h = Math.floor((abs % 86_400_000) / 3_600_000);
  const m = Math.floor((abs % 3_600_000) / 60_000);
  const span = d > 0 ? `${d}d ${h}h` : h > 0 ? `${h}h ${m}m` : `${m}m`;
  return { ms, overdue: ms < 0, text: ms < 0 ? `${span} overdue` : `in ${span}` };
}

export const formatDue = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export async function loadAdminOrders(): Promise<AdminOrder[]> {
  try {
    const res = await fetch("/api/orders/admin", { credentials: "include", cache: "no-store" });
    const data = res.ok ? await res.json() : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function loadAdminOrder(id: string): Promise<AdminOrder | null> {
  try {
    const res = await fetch(`/api/orders/${id}`, { credentials: "include", cache: "no-store" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
