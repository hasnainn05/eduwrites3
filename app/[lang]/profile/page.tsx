"use client";

import { track } from "@/lib/metaPixel";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { clearOrderDraft } from "@/lib/orderDraft";
import {
  Bell,
  PackageCheck,
  RotateCcw,
  CalendarDays,
  CheckCircle2,
  Clock,
  Check,
  Copy,
  CreditCard,
  FileText,
  Landmark,
  Paperclip,
  Upload,
  X,
  Hourglass,
  KeyRound,
  Loader2,
  LogOut,
  Mail,
  Plus,
  Wallet,
  XCircle,
} from "lucide-react";
import { cn, formatDate, getAvatar } from "@/lib/utils";
import { ProfileSkeleton } from "@/components/ProfileSkeleton";
import { useUserContext } from "@/context/useUserContext";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";
import { formatMoney } from "@/lib/orderPricing";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";
import { levelLabel, paperFromLabel, subjectLabel } from "@/lib/i18n/options";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import NotificationItem from "@/components/notifications/NotificationItem";
import { OPEN_ORDER_EVENT, markNotificationsRead, useNotifications } from "@/components/notifications/store";
import ChangePasswordForm from "@/components/auth/ChangePasswordForm";
import { lastDeliveryAt, revisionDays, revisionUntil } from "@/lib/revisionWindow";
import { OrderReview, type OrderReviewData } from "@/components/profile/OrderReview";
import { Deliveries, RevisionForm, RevisionHistory, type Delivery, type FileRef, type Revision } from "@/components/profile/OrderRevision";

type Status = "unpaid" | "pending" | "in-progress" | "delivered" | "revision" | "completed" | "cancelled";

interface Order {
  _id: string;
  service: string;
  paperType?: string;
  academicLevel?: string;
  subject?: string;
  wordCount?: number;
  status: Status;
  budget: number;
  currency?: string;
  deadline: string;
  createdAt?: string;
  updatedAt?: string;
  deliverables?: FileRef[];
  deliveries?: Delivery[];
  revisions?: Revision[];
  subjectDetail?: string;
  paymentChoice?: "card" | "bank_transfer";
  receiptAt?: string;
  payment?: { paidAt: string; amount: number; currency: string; method: string };
  /** The student's review (completed orders only). */
  review?: OrderReviewData;
}

type TUser = {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  role: string;
  emailVerified?: boolean;
  hasPassword?: boolean;
  provider?: string;
};

type Tab = "active" | "delivered" | "completed" | "cancelled" | "all";

/** Being worked on (or waiting for payment): new orders and requested revisions. */
const isActive = (o: Order) => o.status === "unpaid" || o.status === "pending" || o.status === "in-progress" || o.status === "revision";

const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;
const dueText = (iso: string, lang: string) =>
  new Date(iso).toLocaleString(lang, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

// A paid order goes straight to "In progress"; there is no separate
// "awaiting writer" stage for the student.
const STATUS_STYLE: Record<
  Status,
  { key: "statusUnpaid" | "inProgress" | "statusDelivered" | "statusRevision" | "completed" | "cancelled"; className: string }
> = {
  unpaid: { key: "statusUnpaid", className: "bg-slate-100 text-slate-700 ring-slate-300" },
  pending: { key: "inProgress", className: "bg-blue-50 text-blue-700 ring-blue-200" },
  "in-progress": { key: "inProgress", className: "bg-blue-50 text-blue-700 ring-blue-200" },
  delivered: { key: "statusDelivered", className: "bg-violet-50 text-violet-700 ring-violet-200" },
  revision: { key: "statusRevision", className: "bg-orange-50 text-orange-700 ring-orange-200" },
  completed: { key: "completed", className: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  cancelled: { key: "cancelled", className: "bg-red-50 text-red-700 ring-red-200" },
};

function StatusPill({ status }: { status: Status }) {
  const { t } = useI18n();
  const s = STATUS_STYLE[status] ?? STATUS_STYLE.pending;
  return (
    <span
      className={cn(
        "whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
        s.className,
      )}
    >
      {t.profile[s.key]}
    </span>
  );
}

/** Ticks every second; `null` until mounted so server and client match. */
function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Countdown({ deadline, createdAt }: { deadline: string; createdAt?: string }) {
  const { t, lang } = useI18n();
  const p = t.profile;
  const now = useNow();
  const end = new Date(deadline).getTime();
  const start = createdAt ? new Date(createdAt).getTime() : end - 7 * 86_400_000;
  const left = now === null ? null : end - now;
  const overdue = left !== null && left <= 0;

  const parts = useMemo(() => {
    const ms = Math.max(left ?? 0, 0);
    const s = Math.floor(ms / 1000);
    return [
      { label: p.days, value: Math.floor(s / 86400) },
      { label: p.hours, value: Math.floor((s % 86400) / 3600) },
      { label: p.min, value: Math.floor((s % 3600) / 60) },
      { label: p.sec, value: s % 60 },
    ];
  }, [left, p]);

  const progress = now === null ? 0 : Math.min(100, Math.max(0, ((now - start) / Math.max(end - start, 1)) * 100));
  const urgent = left !== null && left < 24 * 3_600_000;

  return (
    <div className="rounded-xl bg-secondary/70 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <Hourglass size={13} aria-hidden /> {overdue ? p.deadlineReached : p.timeLeft}
        </p>
        <p className="text-xs text-muted-foreground">{fill(p.due, { date: dueText(deadline, lang) })}</p>
      </div>
      {overdue ? (
        <p className="mt-2 text-sm font-medium text-ink">
          {p.finishing}
        </p>
      ) : (
        <div className="mt-2.5 grid grid-cols-4 gap-2" aria-live="off">
          {parts.map((p) => (
            <div key={p.label} className="rounded-lg bg-white px-2 py-2 text-center ring-1 ring-border">
              <p
                className={cn(
                  "font-serif text-2xl font-medium leading-none tabular-nums",
                  urgent ? "text-red-600" : "text-ink",
                )}
              >
                {left === null ? "--" : String(p.value).padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{p.label}</p>
            </div>
          ))}
        </div>
      )}
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white ring-1 ring-border">
        <div
          className={cn("h-full rounded-full transition-[width] duration-1000", urgent ? "bg-red-500" : "bg-gold")}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

/** Copy a value, with a short "Copied" confirmation. */
function CopyValue({ text }: { text: string }) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          /* clipboard blocked: the text can still be selected */
        }
      }}
      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-white px-2 py-1 text-xs font-semibold text-ink hover:bg-secondary"
    >
      {done ? <Check size={12} className="text-emerald-600" aria-hidden /> : <Copy size={12} aria-hidden />}
      {done ? t.profile.copied : t.profile.copy}
    </button>
  );
}

type PaymentInfo = {
  card: boolean;
  bank: {
    account: { holder: string; sortCode: string; accountNumber: string; iban: string; bic: string; bank: string };
    reference: string;
    amount: number;
    currency: string;
    /** The amount to send in the account's currency ($ orders go to the GBP account); null if no rate. */
    sendAmount: number | null;
    sendCurrency: string;
  } | null;
};

const RECEIPT_MAX_FILES = 5;
const RECEIPT_MAX_MB = 25;

/**
 * Paying an unpaid order: by card (opens Stripe) and/or by bank transfer
 * (account details, reference, and the receipt upload). Bank transfer is
 * shown first when the student chose it.
 */
function PaymentPanel({
  order,
  onUpdated,
  openBank,
}: {
  order: Order;
  onUpdated: (order: Order) => void;
  openBank?: boolean;
}) {
  const { t } = useI18n();
  const p = t.profile;
  const [info, setInfo] = useState<PaymentInfo | null>(null);
  const [showBank, setShowBank] = useState(Boolean(openBank) || order.paymentChoice === "bank_transfer");
  const [busy, setBusy] = useState<"card" | "receipt" | null>(null);
  const [receipts, setReceipts] = useState<File[]>([]);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch(`/api/orders/${order._id}/payment`, { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setInfo(d))
      .catch(() => {});
  }, [order._id]);
  useEffect(() => {
    if (openBank) setShowBank(true);
  }, [openBank]);

  const payCard = async () => {
    setBusy("card");
    try {
      const res = await fetch(`/api/orders/${order._id}/payment`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "checkout" }),
      });
      const data = await res.json().catch(() => ({}));
      if (data?.url) {
        window.location.assign(data.url);
        return;
      }
      // Turned out to be paid already.
      const updated = data?.order;
      if (updated?._id) {
        onUpdated(updated);
        if (updated.status !== "unpaid") toast.success(p.paymentReceived);
      } else toast.error(data?.message || p.paymentFailed);
    } catch {
      toast.error(p.paymentFailed);
    }
    setBusy(null);
  };

  const addReceipts = (list: FileList | null) => {
    if (!list) return;
    const picked = Array.from(list).filter((f) => {
      if (f.size <= RECEIPT_MAX_MB * 1024 * 1024) return true;
      toast.error(fill(t.order.fileTooBig, { n: RECEIPT_MAX_MB }));
      return false;
    });
    setReceipts((cur) => [...cur, ...picked].slice(0, RECEIPT_MAX_FILES));
  };

  const sendReceipt = async () => {
    if (!receipts.length) return toast.error(p.receiptRequired);
    setBusy("receipt");
    try {
      const fd = new FormData();
      for (const f of receipts) fd.append("file", f);
      const res = await fetch(`/api/orders/${order._id}/receipt`, { method: "POST", credentials: "include", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || t.common.tryAgain);
      onUpdated(data);
      toast.success(p.receiptSent);
    } catch (e: any) {
      toast.error(e?.message || t.common.tryAgain);
    }
    setBusy(null);
  };

  const bank = info?.bank;
  const card = info ? info.card : true;
  const amount = formatMoney(order.budget || 0, order.currency);
  // What to transfer: the order amount, or (for a $ order paid into the GBP
  // account) the amount in £ at today's rate.
  const converted = bank && bank.sendCurrency !== bank.currency;
  const sendText =
    bank && converted && bank.sendAmount !== null ? formatMoney(bank.sendAmount, bank.sendCurrency) : amount;

  const cardButton = (
    <button
      type="button"
      onClick={payCard}
      disabled={busy !== null}
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60"
    >
      {busy === "card" && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />}
      {busy === "card" ? p.openingPayment : `${p.payNow} · ${amount}`}
    </button>
  );

  return (
    <div className="mt-4 rounded-lg bg-slate-50 px-3 py-3 ring-1 ring-inset ring-slate-200">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex gap-2 text-sm leading-relaxed text-slate-700">
          <CreditCard size={16} className="mt-0.5 shrink-0" aria-hidden />
          {p.unpaidNote}
        </p>
        {card && !(showBank && bank) && cardButton}
      </div>

      {bank && !showBank && (
        <button type="button" onClick={() => setShowBank(true)} className="mt-2 text-sm font-semibold text-ink underline underline-offset-4">
          {p.orPayBank}
        </button>
      )}

      {bank && showBank && (
        <div className="mt-3 rounded-lg border border-border bg-white p-4">
          <p className="flex items-center gap-2 font-semibold text-ink">
            <Landmark size={16} className="text-gold" aria-hidden /> {p.bankTitle}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {fill(p.bankIntro, { amount: sendText, ref: bank.reference })}
          </p>
          <dl className="mt-3 grid gap-2 text-sm">
            <div className="flex items-center justify-between gap-3 rounded-md bg-secondary px-3 py-2">
              <dt className="text-muted-foreground">{p.bankAmount}</dt>
              <dd className="flex items-center gap-2 font-semibold text-ink tabular-nums">
                {sendText} <CopyValue text={sendText.replace(/[^\d.,]/g, "")} />
              </dd>
            </div>
            {converted && (
              <p className="px-1 text-xs text-muted-foreground">
                {bank.sendAmount !== null
                  ? fill(p.bankConverted, { amount })
                  : fill(p.bankSendEquivalent, { amount, currency: bank.sendCurrency })}
              </p>
            )}
            <div className="flex items-center justify-between gap-3 rounded-md bg-secondary px-3 py-2">
              <dt className="text-muted-foreground">{p.bankReference}</dt>
              <dd className="flex items-center gap-2 font-semibold text-ink">
                {bank.reference} <CopyValue text={bank.reference} />
              </dd>
            </div>
          </dl>
          <dl className="mt-3 divide-y divide-dashed divide-border rounded-md border border-dashed border-border">
            {(
              [
                [p.bankHolder, bank.account.holder],
                [p.bankSortCode, bank.account.sortCode],
                [p.bankAccountNumber, bank.account.accountNumber],
                [p.bankIban, bank.account.iban],
                [p.bankBic, bank.account.bic],
                [p.bankName, bank.account.bank],
              ] as const
            )
              .filter(([, v]) => v)
              .map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1 px-3 py-2.5 sm:flex-row sm:items-center sm:gap-3">
                  <dt className="w-36 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</dt>
                  <dd className="flex min-w-0 flex-1 items-center justify-between gap-3">
                    <span className="min-w-0 break-words text-sm font-medium text-ink">{value}</span>
                    <CopyValue text={value} />
                  </dd>
                </div>
              ))}
          </dl>
          {bank.account.sortCode && bank.account.iban && (
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.bankHowTo}</p>
          )}

          <p className="mt-4 text-sm font-semibold text-ink">{p.receiptLabel}</p>
          <p className="text-xs text-muted-foreground">{fill(p.receiptHint, { n: RECEIPT_MAX_MB })}</p>
          {receipts.length > 0 && (
            <ul className="mt-2 space-y-1.5">
              {receipts.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm">
                  <Paperclip size={14} className="shrink-0 text-muted-foreground" aria-hidden />
                  <span className="min-w-0 flex-1 truncate text-ink">{f.name}</span>
                  <button
                    type="button"
                    onClick={() => setReceipts((cur) => cur.filter((_, j) => j !== i))}
                    aria-label={`${t.order.removeFile}: ${f.name}`}
                    className="rounded p-0.5 text-muted-foreground hover:bg-secondary"
                  >
                    <X size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            {receipts.length < RECEIPT_MAX_FILES && (
              <button
                type="button"
                onClick={() => input.current?.click()}
                disabled={busy !== null}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary disabled:opacity-60"
              >
                <Upload size={15} aria-hidden /> {receipts.length ? t.order.addMoreFiles : p.chooseReceipt}
              </button>
            )}
            <button
              type="button"
              onClick={sendReceipt}
              disabled={busy !== null || receipts.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft disabled:opacity-50"
            >
              {busy === "receipt" && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />}
              {p.sendReceipt}
            </button>
          </div>
          <input
            ref={input}
            type="file"
            multiple
            accept="image/*,.pdf"
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => {
              addReceipts(e.target.files);
              e.target.value = "";
            }}
          />
          {card && (
            <div className="mt-4 flex flex-col gap-2 border-t border-dashed border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">{p.orPayCard}</p>
              {cardButton}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function OrderCard({
  order,
  focused,
  onUpdated,
  openBank,
  userName,
}: {
  order: Order;
  focused?: boolean;
  /** The student's name, suggested as the name shown with a review. */
  userName: string;
  onUpdated: (order: Order) => void;
  /** Just placed with bank transfer: show the account details straight away. */
  openBank?: boolean;
}) {
  const { t, lang } = useI18n();
  const p = t.profile;
  const title = paperFromLabel(t.options, order.paperType) || order.service || p.order;
  const meta = [
    order.subject ? subjectLabel(t.options, order.subject) + (order.subjectDetail ? ` (${order.subjectDetail})` : "") : null,
    levelLabel(t.options, order.academicLevel),
    order.wordCount ? fill(t.calculator.words, { n: order.wordCount.toLocaleString(lang) }) : null,
  ].filter(Boolean);
  const deliveries = order.deliveries ?? [];
  const revisions = order.revisions ?? [];
  const lastRevision = revisions[revisions.length - 1];
  const hasFiles = ["delivered", "revision", "completed"].includes(order.status);
  // Free revisions until 5, 7 or 14 days after the latest delivery (by size); then it completes by itself.
  const revisionEnds = revisionUntil(lastDeliveryAt(order.deliveries), order.wordCount);

  return (
    <article
      id={`order-${order._id}`}
      className={cn(
        "scroll-mt-24 rounded-2xl border bg-white p-4 transition-shadow sm:p-5",
        focused ? "border-gold ring-2 ring-gold/50" : "border-border",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink/5 text-ink">
            <FileText size={18} aria-hidden />
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-ink">{title}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {orderNo(order._id)}
              {meta.length > 0 && <> · {meta.join(" · ")}</>}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <StatusPill status={order.status} />
          {order.budget ? (
            <span className="text-sm font-semibold text-ink tabular-nums">{formatMoney(order.budget, order.currency)}</span>
          ) : null}
        </div>
      </div>

      {order.status === "unpaid" && <PaymentPanel order={order} onUpdated={onUpdated} openBank={openBank} />}

      {order.status === "pending" && order.paymentChoice === "bank_transfer" && !order.payment && (
        <p className="mt-4 flex gap-2 rounded-lg bg-amber-50 px-3 py-2.5 text-sm leading-relaxed text-amber-800 ring-1 ring-inset ring-amber-200">
          <Landmark size={16} className="mt-0.5 shrink-0" aria-hidden />
          {fill(p.receiptChecking, { date: order.receiptAt ? formatDate(order.receiptAt, lang) : "" })}
        </p>
      )}

      {(order.status === "pending" || order.status === "in-progress") && (
        <div className="mt-4">
          <Countdown deadline={order.deadline} createdAt={order.createdAt} />
        </div>
      )}

      {order.status === "revision" && lastRevision && (
        <p className="mt-4 flex gap-2 rounded-lg bg-orange-50 px-3 py-2.5 text-sm leading-relaxed text-orange-800 ring-1 ring-inset ring-orange-200">
          <RotateCcw size={16} className="mt-0.5 shrink-0" aria-hidden />
          {fill(p.revisionInProgress, { date: formatDate(lastRevision.createdAt, lang) })}
        </p>
      )}

      {hasFiles && (
        <div className="mt-4 border-t border-dashed border-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{p.yourFiles}</p>
          <Deliveries deliveries={deliveries} />
          {order.status === "delivered" && revisionEnds && (
            <p className="mt-3 flex gap-2 rounded-lg bg-violet-50 px-3 py-2.5 text-sm leading-relaxed text-violet-900 ring-1 ring-inset ring-violet-200">
              <Clock size={16} className="mt-0.5 shrink-0" aria-hidden />
              {fill(p.revisionWindow, { date: formatDate(revisionEnds, lang), days: revisionDays(order.wordCount) })}
            </p>
          )}
          {order.status === "delivered" && <RevisionForm<Order> orderId={order._id} onDone={onUpdated} />}
          {order.status === "completed" && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-emerald-700">
              <CheckCircle2 size={15} aria-hidden /> {p.completedNote}
            </p>
          )}
          {order.status === "completed" && (
            <OrderReview
              orderId={order._id}
              review={order.review}
              userName={userName}
              onDone={(review) => onUpdated({ ...order, review })}
            />
          )}
        </div>
      )}

      <RevisionHistory revisions={revisions} />
    </article>
  );
}

export default function Profile() {
  const [user, setUserDetail] = useState<TUser | null>(null);
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(1);
  const [tab, setTab] = useState<Tab>("active");
  const { setUser } = useUserContext();
  const { items: notifications } = useNotifications();
  const unreadNotifications = notifications.filter((n) => !n.read);
  // An order opened from a notification: its tab is shown and the card highlighted.
  const [focusId, setFocusId] = useState<string | null>(null);
  const [showVerify, setShowVerify] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { t, lang, href } = useI18n();
  const p = t.profile;

  const handleLogout = async () => {
    try {
      setLoading(3);
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.replace(href("/login"));
    } catch (err) {
      console.log("Error : ", err);
    } finally {
      setLoading(0);
    }
  };

  useEffect(() => {
    let alive = true;
    // `quiet`: refresh in the background without the loading skeleton.
    const load = async (quiet = false, attempt = 0) => {
      if (!quiet && attempt === 0) setLoading(1);
      try {
        const [meRes, ordersRes] = await Promise.all([
          fetch("/api/auth/me", { credentials: "include", cache: "no-store" }),
          fetch("/api/orders/my", { credentials: "include", cache: "no-store" }),
        ]);
        if (!alive) return;
        // Not signed in (401): log in and come back here. Any other error is
        // a hiccup: try again shortly instead of sending them to log in.
        if (meRes.status === 401 || ordersRes.status === 401) {
          if (quiet) return;
          router.replace(`${href("/login")}?next=${encodeURIComponent(href("/profile"))}`);
          return;
        }
        if (!meRes.ok || !ordersRes.ok) {
          if (!quiet && attempt < 4) {
            setTimeout(() => alive && load(false, attempt + 1), 1500 * (attempt + 1));
            return;
          }
          throw new Error(`Profile load failed (${meRes.status}/${ordersRes.status})`);
        }
        const me = await meRes.json();
        const data = await ordersRes.json();
        if (!alive) return;
        setUserDetail(me?.user);
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load profile", error);
        // A dropped connection: try again before giving up.
        if (!quiet && attempt < 4 && !(error instanceof Error && error.message.startsWith("Profile load failed"))) {
          setTimeout(() => alive && load(false, attempt + 1), 1500 * (attempt + 1));
          return;
        }
      }
      if (!quiet && alive) setLoading(0);
    };
    load();
    // Keep orders up to date: when the tab becomes visible again, when the
    // page is restored from the browser's back/forward cache, and every minute.
    const refresh = () => document.visibilityState === "visible" && load(true);
    const onShow = (e: PageTransitionEvent) => e.persisted && load(true);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", onShow);
    const t = setInterval(refresh, 60_000);
    return () => {
      alive = false;
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", onShow);
      clearInterval(t);
    };
  }, [router]);

  // Back from Stripe (?payment=success|cancelled&order=<id>&session_id=…):
  // record the payment, say how it went, and show the order.
  const paymentHandled = useRef(false);
  // Just placed with bank transfer (?payment=bank): open its bank details.
  const [bankOrderId, setBankOrderId] = useState<string | null>(null);
  useEffect(() => {
    if (loading === 1 || paymentHandled.current) return;
    const q = new URLSearchParams(window.location.search);
    const outcome = q.get("payment");
    const id = q.get("order");
    if (!outcome || !id) return;
    paymentHandled.current = true;
    // Paid, or left Stripe for here: that order is done with the order form.
    clearOrderDraft();
    // Clean the address so a reload doesn't repeat this.
    window.history.replaceState(null, "", `${window.location.pathname}#order-${id}`);
    hashHandled.current = false;
    if (outcome === "cancelled") {
      toast.info(p.paymentCancelled);
      return;
    }
    if (outcome === "bank") {
      setBankOrderId(id);
      return;
    }
    fetch(`/api/orders/${id}/payment`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "confirm", sessionId: q.get("session_id") ?? undefined }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((o: Order | null) => {
        if (!o?._id) return;
        setOrders((list) => list.map((x) => (x._id === o._id ? { ...x, ...o } : x)));
        if (o.status === "unpaid") toast.info(p.paymentProcessing);
        else {
          toast.success(p.paymentReceived);
          // Same event id as the server's report, so Meta counts it once.
          track("Purchase", { value: o.budget, currency: o.currency }, `purchase-${o._id}`);
        }
      })
      .catch(() => toast.info(p.paymentProcessing));
  }, [loading, p]);

  // Open an order from a notification: from the address (#order-<id>) when the
  // page loads, or from a click on a notification while already here.
  const hashHandled = useRef(false);
  useEffect(() => {
    if (loading === 1) return;
    const show = (id: string) => {
      const order = orders.find((o) => o._id === id);
      if (!order) return;
      setTab(
        order.status === "completed" || order.status === "cancelled" || order.status === "delivered"
          ? order.status
          : "active",
      );
      setFocusId(id);
      markNotificationsRead(notifications.filter((n) => n.orderId === id && !n.read).map((n) => n._id));
      setTimeout(() => document.getElementById(`order-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
      setTimeout(() => setFocusId((f) => (f === id ? null : f)), 4000);
    };
    if (!hashHandled.current && orders.length > 0) {
      hashHandled.current = true;
      const m = window.location.hash.match(/^#order-([0-9a-f]+)$/);
      if (m) show(m[1]);
    }
    const onOpen = (e: Event) => show((e as CustomEvent<string>).detail);
    window.addEventListener(OPEN_ORDER_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ORDER_EVENT, onOpen);
  }, [loading, orders, notifications]);

  if (loading === 1) return <ProfileSkeleton />;

  const activeOrders = orders.filter(isActive);
  const deliveredOrders = orders.filter((o) => o.status === "delivered");
  const completedOrders = orders.filter((o) => o.status === "completed");
  const cancelledOrders = orders.filter((o) => o.status === "cancelled");
  // What the student has paid: everything except unpaid and cancelled orders.
  const totalSpent = orders
    .filter((o) => o.status !== "cancelled" && o.status !== "unpaid")
    .reduce((sum, o) => sum + (o.budget || 0), 0);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "active", label: p.inProgress, count: activeOrders.length },
    { id: "delivered", label: p.statusDelivered, count: deliveredOrders.length },
    { id: "completed", label: p.completed, count: completedOrders.length },
    { id: "cancelled", label: p.cancelled, count: cancelledOrders.length },
    { id: "all", label: p.all, count: orders.length },
  ];
  const visible =
    tab === "active"
      ? activeOrders
      : tab === "delivered"
        ? deliveredOrders
        : tab === "completed"
        ? completedOrders
        : tab === "cancelled"
          ? cancelledOrders
          : orders;

  const stats = [
    { label: p.inProgress, value: String(activeOrders.length), icon: Clock },
    { label: p.statusDelivered, value: String(deliveredOrders.length), icon: PackageCheck },
    { label: p.completed, value: String(completedOrders.length), icon: CheckCircle2 },
    { label: p.cancelled, value: String(cancelledOrders.length), icon: XCircle },
    { label: p.totalSpent, value: formatMoney(totalSpent, orders[0]?.currency), icon: Wallet },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <section className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl font-semibold text-gold">
            {user?.name ? getAvatar(user.name) : "—"}
          </div>
          <div className="min-w-0">
            <h1 className="truncate font-serif text-2xl font-medium text-ink">
              {fill(p.hi, { name: user?.name?.split(" ")[0] ?? "" })}
            </h1>
            <div className="mt-1 flex flex-col gap-1 text-sm text-muted-foreground sm:flex-row sm:gap-4">
              {user?.email && (
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Mail size={14} aria-hidden /> <span className="truncate">{user.email}</span>
                </span>
              )}
              {user?.createdAt && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} aria-hidden /> {fill(p.memberSince, { date: formatDate(user.createdAt, lang) })}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href={href("/order")}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-bold text-ink hover:bg-gold/90 sm:flex-none"
          >
            <Plus size={16} aria-hidden /> {p.newOrder}
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
          >
            {loading === 3 ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} aria-hidden />}
            {t.nav.signOut}
          </button>
        </div>
      </section>

      {unreadNotifications.length > 0 && (
        <section className="mt-4 overflow-hidden rounded-2xl border border-gold/60 bg-white">
          <div className="flex flex-col gap-1 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink">
              <Bell size={16} className="shrink-0 text-gold" aria-hidden /> {t.notifications.profileTitle}
            </h2>
            <button
              type="button"
              onClick={() => markNotificationsRead()}
              className="shrink-0 self-start text-sm font-medium text-ink underline underline-offset-4 hover:text-ink-soft sm:self-auto"
            >
              {t.notifications.markAll}
            </button>
          </div>
          <div className="divide-y divide-border">
            {unreadNotifications.map((n) => (
              <NotificationItem key={n._id} n={n} highlight />
            ))}
          </div>
        </section>
      )}

      {user?.emailVerified === false && (
        <section className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-ink">{t.auth.verifyTitle}</h2>
              <p className="mt-0.5 text-sm text-amber-900">
                {p.verifyText}
              </p>
            </div>
            {!showVerify && (
              <button
                type="button"
                onClick={() => setShowVerify(true)}
                className="shrink-0 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft"
              >
                {p.verifyNow}
              </button>
            )}
          </div>
          {showVerify && (
            <div className="mt-4 max-w-md">
              <VerifyEmailForm
                email={user.email}
                sendOnOpen
                onVerified={(u) => {
                  setUser(u);
                  setUserDetail((prev) => (prev ? { ...prev, emailVerified: true } : prev));
                  setShowVerify(false);
                }}
              />
            </div>
          )}
        </section>
      )}

      {/* Stats */}
      <div className="ew-stagger mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4 [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="min-w-0 rounded-2xl border border-border bg-white p-3.5 sm:p-4">
              <p className="flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-muted-foreground">
                <Icon size={14} className="hidden shrink-0 sm:block" aria-hidden /> {s.label}
              </p>
              <p className="mt-1.5 truncate font-serif text-lg font-medium text-ink tabular-nums sm:text-2xl">
                {s.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Orders */}
        <section className="min-w-0">
          <div
            role="tablist"
            aria-label="Orders"
            className="flex gap-1 overflow-x-auto rounded-lg bg-secondary p-1 [scrollbar-width:none] sm:grid sm:grid-cols-5"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex flex-1 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-[12px] font-semibold transition-colors sm:min-w-0 sm:gap-2 sm:px-2 sm:text-sm",
                  tab === t.id ? "bg-white text-ink shadow-sm" : "text-muted-foreground hover:text-ink",
                )}
              >
                {t.label}
                <span
                  className={cn(
                    "hidden rounded-full px-1.5 text-xs tabular-nums sm:inline",
                    tab === t.id ? "bg-ink text-white" : "bg-white text-muted-foreground",
                  )}
                >
                  {t.count}
                </span>
              </button>
            ))}
          </div>

          <div key={tab} className="ew-stagger mt-4 space-y-3">
            {visible.length > 0 ? (
              visible.map((o) => (
                <OrderCard
                  key={o._id}
                  order={o}
                  focused={o._id === focusId}
                  onUpdated={(updated) => setOrders((cur) => cur.map((x) => (x._id === updated._id ? updated : x)))}
                  openBank={o._id === bankOrderId}
                  userName={user?.name ?? ""}
                />
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center">
                <FileText size={32} className="mx-auto mb-3 text-muted-foreground/50" aria-hidden />
                <p className="text-muted-foreground">
                  {tab === "completed"
                    ? p.noCompleted
                    : tab === "cancelled"
                      ? p.noCancelled
                      : tab === "active"
                        ? p.noActive
                        : p.noOrders}
                </p>
                <Link
                  href={href("/order")}
                  className="mt-5 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft"
                >
                  <Plus size={15} aria-hidden /> {p.placeOrder}
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Side: WhatsApp support */}
        <aside className="lg:sticky lg:top-24">
          <div className="rounded-2xl border border-[#25D366]/30 bg-[#25D366]/[0.07] p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]">
              <WhatsAppIcon size={24} className="!text-white" />
            </span>
            <h2 className="mt-3 font-serif text-lg font-medium text-ink">{t.common.liveChat}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{p.chatText}</p>
            <a
              href={whatsappUrl(t.common.whatsappOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1fb857]"
            >
              <WhatsAppIcon size={18} className="!text-white" /> {t.contact.chatButton}
            </a>
            <p className="mt-2 text-center text-xs text-muted-foreground">{WHATSAPP_DISPLAY}</p>
          </div>

          <div className="mt-4 rounded-2xl border border-border bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-semibold text-ink">
                <KeyRound size={16} aria-hidden /> {t.auth.password}
              </h2>
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-expanded={showPassword}
                className="text-sm font-semibold text-ink underline underline-offset-4"
              >
                {showPassword ? t.common.cancel : user?.hasPassword === false ? p.setPassword : p.change}
              </button>
            </div>
            {showPassword ? (
              <div className="mt-4">
                <ChangePasswordForm
                  hasPassword={user?.hasPassword !== false}
                  onDone={() => {
                    setShowPassword(false);
                    setUserDetail((prev) => (prev ? { ...prev, hasPassword: true } : prev));
                  }}
                />
              </div>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">
                {user?.hasPassword === false
                  ? user.provider === "facebook"
                    ? p.facebookOnly
                    : p.googleOnly
                  : p.changeNote}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
