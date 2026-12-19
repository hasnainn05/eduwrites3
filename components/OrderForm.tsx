"use client";

import { adCookies, track } from "@/lib/metaPixel";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import { AlertCircle, ArrowLeft, ArrowRight, Check, FileText, Minus, Plus, Upload, X } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import LoginModal from "@/components/LoginModal";
import { usePrices } from "@/lib/pricingClient";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";
import * as opt from "@/lib/i18n/options";
import PagesInput from "@/components/PagesInput";
import ListSelect from "@/components/ListSelect";
import { DRAFT_KEY, CHECKOUT_KEY, clearOrderDraft, readCheckout, type SavedCheckout } from "@/lib/orderDraft";
import {
  CITATION_STYLES,
  DEADLINES,
  DEFAULT_CITATION_STYLE,
  DEFAULT_LANGUAGE,
  DEFAULT_WRITER_TIER,
  FIRST_ORDER_DISCOUNT,
  LANGUAGES,
  LEVELS,
  MAX_PAGES,
  ORDER_TYPES,
  PAPER_TYPES,
  POPULAR_PAPER_TYPES,
  POPULAR_SUBJECTS,
  SUBJECTS,
  OTHER_SUBJECT,
  DEFAULT_DEADLINE,
  WRITER_TIERS,
  calculatePrice,
  deadlineFactorForHours,
  dataAnalysisDays,
  dataAnalysisPreset,
  deadlinePresets,
  isDataAnalysisPaper,
  findPaperType,
  wordsFor,
  type OrderType,
  LINE_SPACINGS,
  asSpacing,
  spacingFactor,
  spacingHint,
  type LineSpacing,
} from "@/lib/orderPricing";

export interface OrderFormDefaults {
  type?: OrderType;
  paper?: string;
  pages?: number;
  level?: string;
  language?: string;
  deadline?: string;
  /** A concrete due date/time (datetime-local string) from the calculator. */
  deadlineAt?: string;
  spacing?: LineSpacing;
}

const STEP_COUNT = 3;
// Same limits as the server (lib/orders.ts, app/api/orders/route.ts).
const MAX_FILE_MB = 25;
const MAX_FILES = 10;
/** One request carries all the files; stay under the hosting limit. */
const MAX_TOTAL_MB = 95;

type Draft = {
  type: OrderType;
  paper: string;
  subject: string;
  /** Optional: the student's specific field or research area. */
  subjectOther: string;
  level: string;
  language: string;
  pages: number;
  spacing: LineSpacing;
  deadlinePreset: string;
  deadlineAt: string; // value for <input type="datetime-local">
  topic: string;
  instructions: string;
  references: number;
  citationStyle: string;
  writerTier: string;
  fullName: string;
  email: string;
  whatsapp: string;
};

function toLocalInput(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

function hoursFromNow(hours: number) {
  return toLocalInput(new Date(Date.now() + hours * 3600_000));
}

const inputClass =
  "w-full rounded-md border border-input bg-white px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";
// Same as inputClass but with a chevron dropdown icon for <select> fields.
const selectClass = cn(inputClass, "select-chevron");
const labelClass = "text-sm font-semibold text-ink";

function Chip({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded px-2.5 py-1 text-xs font-medium transition-colors",
        active ? "bg-ink text-white" : "bg-secondary text-ink hover:bg-gold-soft",
      )}
    >
      {children}
    </button>
  );
}

export default function OrderForm({ defaults = {} }: { defaults?: OrderFormDefaults }) {
  const { user, isLoading } = useUserContext();
  const topRef = useRef<HTMLDivElement>(null);

  const initialType: OrderType = defaults.type === "editing" ? "editing" : "writing";
  const initialPreset = DEADLINES.find((d) => d.value === defaults.deadline)?.value ?? DEFAULT_DEADLINE.value;

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Draft>({
    type: initialType,
    paper: findPaperType(initialType, defaults.paper).value,
    subject: "",
    subjectOther: "",
    level: LEVELS.some((l) => l.value === defaults.level) ? defaults.level! : "undergraduate",
    language: LANGUAGES.some((l) => l.value === defaults.language) ? defaults.language! : DEFAULT_LANGUAGE,
    pages: Math.min(Math.max(defaults.pages || 1, 1), MAX_PAGES),
    spacing: asSpacing(defaults.spacing),
    deadlinePreset: initialPreset,
    deadlineAt: "",
    topic: "",
    instructions: "",
    references: 0,
    citationStyle: DEFAULT_CITATION_STYLE,
    writerTier: DEFAULT_WRITER_TIER,
    fullName: "",
    email: "",
    whatsapp: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [agreed, setAgreed] = useState(true);
  // A deadline the student chose (or brought from the calculator) is kept as is.
  const [deadlineTouched, setDeadlineTouched] = useState(Boolean(defaults.deadlineAt));
  const [submitting, setSubmitting] = useState(false);
  // On the way to Stripe's payment page: keep the button busy until it opens.
  const [redirecting, setRedirecting] = useState(false);
  // Back from Stripe with the browser's Back button: the page is restored as
  // it was left (button busy), so make it usable again.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setRedirecting(false);
      setSubmitting(false);
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);
  const [submitted, setSubmitted] = useState<{ id: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // "Complete the highlighted fields" next to the button after a failed try.
  const [fixHint, setFixHint] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [payAfterLogin, setPayAfterLogin] = useState(false);
  const checkoutRef = useRef<string | null>(null);

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const rest = { ...e };
      delete rest[key as string];
      return rest;
    });
  };

  // Set the deadline on the client (it depends on the current time) and restore
  // any unsent draft, unless the visitor arrived with fresh calculator choices.
  useEffect(() => {
    const fromCalculator = Boolean(defaults.type || defaults.paper || defaults.pages || defaults.deadlineAt);
    let restored: Partial<Draft> | null = null;
    if (!fromCalculator) {
      try {
        const raw = sessionStorage.getItem(DRAFT_KEY);
        if (raw) restored = JSON.parse(raw);
      } catch {
        /* storage unavailable */
      }
    }
    // Back from Stripe after the page was reloaded: the same details are
    // restored, so go straight to the last step (the order is reused).
    if (restored && readCheckout()) setStep(STEP_COUNT - 1);
    setForm((f) => {
      const next = { ...f, ...(restored || {}) };
      // Drafts saved before 1.5 spacing existed have singleSpaced instead.
      const old = restored as { singleSpaced?: boolean; spacing?: string } | null;
      next.spacing = asSpacing(old?.spacing ?? (old?.singleSpaced ? "single" : next.spacing));
      // A calendar date passed from the price calculator wins.
      if (defaults.deadlineAt && new Date(defaults.deadlineAt).getTime() > Date.now()) {
        next.deadlineAt = defaults.deadlineAt;
      } else if (!next.deadlineAt || new Date(next.deadlineAt).getTime() < Date.now()) {
        const preset = DEADLINES.find((d) => d.value === next.deadlinePreset) ?? DEFAULT_DEADLINE;
        next.deadlineAt = hoursFromNow(preset.hours);
      }
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pre-fill contact details for signed-in users
  useEffect(() => {
    if (!user) return;
    setForm((f) => ({
      ...f,
      fullName: f.fullName || user.name || "",
      email: f.email || user.email || "",
    }));
  }, [user]);

  // Keep an unsent draft so nothing is lost if the visitor leaves to log in.
  useEffect(() => {
    if (submitted) return;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {
      /* storage unavailable */
    }
  }, [form, submitted]);

  const { t, lang, href } = useI18n();
  const o = t.order;
  // Subjects sorted by name in the page's language, "Other" last.
  const sortedSubjects = useMemo(
    () =>
      SUBJECTS.filter((s) => s !== OTHER_SUBJECT)
        .sort((a, b) => opt.subjectLabel(t.options, a).localeCompare(opt.subjectLabel(t.options, b), lang))
        .concat(OTHER_SUBJECT),
    [t.options, lang],
  );
  const paperType = findPaperType(form.type, form.paper);
  const typeLabel = ORDER_TYPES.find((t) => t.value === form.type)?.label ?? "";
  const hoursLeft = form.deadlineAt
    ? (new Date(form.deadlineAt).getTime() - Date.now()) / 3600_000
    : DEFAULT_DEADLINE.hours;
  const deadlineFactor = deadlineFactorForHours(Math.max(hoursLeft, 0));
  const dataAnalysis = form.type === "writing" && isDataAnalysisPaper(form.paper);
  const standardDays = dataAnalysisDays(form.pages * spacingFactor(form.spacing));
  // Data analysis: the deadline follows the length (standard delivery time)
  // until the student picks a deadline themselves.
  useEffect(() => {
    if (!dataAnalysis || deadlineTouched) return;
    const preset = dataAnalysisPreset(form.pages * spacingFactor(form.spacing));
    setForm((f) =>
      f.deadlinePreset === preset && f.deadlineAt ? f : { ...f, deadlinePreset: preset, deadlineAt: hoursFromNow(standardDays * 24) },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataAnalysis, deadlineTouched, standardDays]);
  const words = wordsFor(form.pages, form.spacing);
  const pagesLabel = `${form.pages} ${form.pages === 1 ? "page" : "pages"}`;

  const { prices, ready: pricesReady, money, payments } = usePrices();
  // Both ways to pay on: the student chooses. Otherwise whichever is on.
  const [payMethod, setPayMethod] = useState<"card" | "bank">("card");
  const method: "card" | "bank" | null =
    payments.card && payments.bank ? payMethod : payments.card ? "card" : payments.bank ? "bank" : null;
  const { full, price, volumePercent, volumeFreePages } = useMemo(
    () =>
      calculatePrice({
        type: form.type,
        level: form.level,
        pages: form.pages,
        spacing: form.spacing,
        deadlineFactor,
        writerTier: form.writerTier,
        prices,
        dataAnalysis,
        hours: Math.max(hoursLeft, 0),
        paper: form.paper,
      }),
    [form.type, form.level, form.pages, form.spacing, deadlineFactor, form.writerTier, prices, dataAnalysis, hoursLeft, form.paper],
  );
  // English labels go to the team (admin panel, order notes); the student sees translations.
  const tierLabel = WRITER_TIERS.find((w) => w.value === form.writerTier)?.label ?? "";
  const shown = {
    type: t.options.orderTypes[form.type],
    paper: opt.paperLabel(t.options, form.paper),
    level: opt.levelLabel(t.options, form.level),
    pages: `${form.pages} ${form.pages === 1 ? t.calculator.page : t.calculator.pagesWord}`,
    words: fill(t.calculator.words, { n: words.toLocaleString(lang) }),
    tier: opt.writerTiers(t.options).find((w) => w.value === form.writerTier)?.label ?? "",
  };

  const switchType = (next: OrderType) => {
    setForm((f) => ({
      ...f,
      type: next,
      paper: PAPER_TYPES[next].some((p) => p.value === f.paper) ? f.paper : PAPER_TYPES[next][0].value,
    }));
  };

  const setPreset = (value: string) => {
    const preset = deadlinePresets(true).find((d) => d.value === value);
    if (!preset) return;
    setForm((f) => ({ ...f, deadlinePreset: value, deadlineAt: hoursFromNow(preset.hours) }));
    setErrors((e) => {
      const rest = { ...e };
      delete rest.deadlineAt;
      return rest;
    });
  };

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!form.subject) e.subject = o.errSubject;
      if (!form.deadlineAt || hoursLeft < 12) e.deadlineAt = o.errDeadline;
    }
    if (s === 1) {
      if (!form.topic.trim()) e.topic = o.errTopic;
      if (form.instructions.trim().length < 20) e.instructions = o.errInstructions;
    }
    if (s === 2) {
      if (!agreed) e.agreed = o.errTerms;
    }
    setErrors(e);
    const keys = Object.keys(e);
    setFixHint(keys.length > 0);
    // The button is at the bottom: bring the first problem into view.
    if (keys.length) {
      requestAnimationFrame(() => {
        const first = keys
          .map((k) => document.getElementById(`order-error-${k}`))
          .filter((el): el is HTMLElement => Boolean(el))
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
        const block = first?.parentElement;
        if (!block) return;
        block.scrollIntoView({ behavior: "smooth", block: "center" });
        const field = block.querySelector<HTMLElement>("input, textarea, select, button[aria-haspopup]");
        field?.focus({ preventScroll: true });
      });
    }
    return keys.length === 0;
  };

  const goTo = (s: number) => {
    setFixHint(false);
    setStep(s);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const next = () => {
    if (validate(step)) goTo(step + 1);
  };

  // Add the chosen files to the list (skipping duplicates and files that are too big).
  const onFiles = (list: FileList | null) => {
    if (!list?.length) return;
    const picked = Array.from(list);
    if (picked.some((f) => f.size > MAX_FILE_MB * 1024 * 1024)) toast.error(fill(o.fileTooBig, { n: MAX_FILE_MB }));
    const next = [...files];
    for (const f of picked) {
      if (f.size > MAX_FILE_MB * 1024 * 1024) continue;
      if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    }
    if (next.length > MAX_FILES) toast.error(fill(o.maxFiles, { max: MAX_FILES }));
    const kept = next.slice(0, MAX_FILES);
    while (kept.length && kept.reduce((n, f) => n + f.size, 0) > MAX_TOTAL_MB * 1024 * 1024) {
      kept.pop();
      toast.error(fill(o.filesTooLarge, { n: MAX_TOTAL_MB }), { toastId: "files-too-large" });
    }
    setFiles(kept);
  };

  // Actually create the order. Only called once the visitor is signed in.
  const placeOrder = async () => {
    const referencesText =
      form.references > 0 ? `${form.references} reference${form.references === 1 ? "" : "s"}` : "Writer's discretion";
    const citationLabel = CITATION_STYLES.find((c) => c.value === form.citationStyle)?.label ?? "Writer decides";

    const description = [
      `Topic: ${form.topic.trim()}`,
      `Order type: ${typeLabel}`,
      `Length: ${pagesLabel} (${words.toLocaleString("en-US")} words, ${
        form.spacing === "single" ? "single (1.0)" : form.spacing === "onehalf" ? "1.5" : "double (2.0)"
      } line spacing)`,
      `References: ${referencesText}`,
      `Citation style: ${citationLabel}`,
      `Writer tier: ${tierLabel}`,
      "",
      form.instructions.trim(),
    ].join("\n");

    const name = (user?.name || form.fullName || "").trim();
    const email = (user?.email || form.email || "").trim();

    const fd = new FormData();
    fd.append("fullName", name);
    fd.append("email", email);
    if (form.whatsapp.trim()) fd.append("whatsapp", form.whatsapp.trim());
    fd.append("serviceType", paperType.service);
    fd.append("paperType", paperType.label);
    fd.append("academicLevel", form.level);
    fd.append("language", form.language);
    fd.append("subject", form.subject);
    if (form.subjectOther.trim()) fd.append("subjectDetail", form.subjectOther.trim().slice(0, 150));
    fd.append("wordCount", String(words));
    fd.append("deadline", new Date(form.deadlineAt).toISOString());
    fd.append("budget", String(price));
    fd.append("references", String(form.references));
    fd.append("citationStyle", form.citationStyle);
    fd.append("writerTier", form.writerTier);
    fd.append("spacing", form.spacing);
    // For a page loaded before 1.5 spacing existed (the server reads either).
    fd.append("singleSpaced", String(form.spacing === "single"));
    fd.append("orderType", form.type);
    fd.append("description", description);
    for (const f of files) fd.append("attachment", f);
    if (method) fd.append("paymentMethod", method);
    // Same id for every try of this checkout (retries, or coming back from
    // Stripe), so it never makes a duplicate; new details make a new order.
    const fp = JSON.stringify([form, files.map((f) => `${f.name}:${f.size}`)]);
    const saved = readCheckout();
    if (saved?.fp === fp) checkoutRef.current = saved.ref;
    else if (!checkoutRef.current || saved) checkoutRef.current = crypto.randomUUID();
    try {
      sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify({ ref: checkoutRef.current, fp } satisfies SavedCheckout));
    } catch {
      /* storage unavailable: retries in this page still reuse the id */
    }
    fd.append("clientRef", checkoutRef.current);
    // Ad measurement (only with cookie consent): lets the server report the purchase to Meta.
    const ad = adCookies();
    if (ad) {
      fd.append("adConsent", "1");
      if (ad.fbp) fd.append("fbp", ad.fbp);
      if (ad.fbc) fd.append("fbc", ad.fbc);
    }

    try {
      setSubmitting(true);
      // Retry automatically if the connection drops (e.g. "Failed to fetch").
      let res: Response | null = null;
      for (let attempt = 0; attempt < 3 && !res; attempt++) {
        try {
          res = await fetch("/api/orders", { method: "POST", body: fd, credentials: "include" });
        } catch (netErr) {
          if (attempt === 2)
            throw new Error(
              o.connectionDropped,
            );
          await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        }
      }
      if (!res) throw new Error(o.submitFailed);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 401 || data?.needsVerification) {
          setLoginOpen(true);
          return;
        }
        throw new Error(data?.message || o.submitFailed);
      }
      const order = await res.json().catch(() => ({}));
      if (order?._id) track("InitiateCheckout", { value: order.budget, currency: order.currency, content_name: paperType.label }, `checkout-${order._id}`);
      // Going to Stripe: keep the draft and checkout so Back returns here with
      // the same order. Any other outcome: the order is placed; start fresh.
      if (!order?.checkoutUrl) {
        checkoutRef.current = null;
        clearOrderDraft();
      }
      // Bank transfer: the profile shows the account details and takes the receipt.
      if (order?.bankTransfer) {
        setRedirecting(true);
        window.location.assign(`${href("/profile")}?payment=bank&order=${order._id}#order-${order._id}`);
        return;
      }
      // Card: the order is saved as unpaid; pay on Stripe's page.
      if (order?.checkoutUrl) {
        setRedirecting(true);
        window.location.assign(order.checkoutUrl);
        return;
      }
      if (order?.status === "unpaid") {
        // Saved, but the payment page didn't open: pay from the profile.
        toast.error(o.checkoutFailed);
        window.location.assign(`${href("/profile")}#order-${order._id}`);
        return;
      }
      setSubmitted({
        id: String(order?._id || "")
          .slice(-6)
          .toUpperCase(),
      });
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err: any) {
      toast.error(err?.message || t.common.tryAgain);
    } finally {
      setSubmitting(false);
    }
  };

  // "Proceed to pay": a signed-out visitor is asked to log in first (their
  // draft is already saved), then the order is placed automatically.
  const submit = () => {
    if (!validate(2)) return;
    if (isLoading) return;
    // Signed out, or signed in without a verified email: the dialog handles
    // both, then the order is placed automatically.
    if (!user?.email || user.emailVerified === false) {
      setLoginOpen(true);
      return;
    }
    placeOrder();
  };

  // After the login modal signs the visitor in, continue to place the order.
  useEffect(() => {
    if (payAfterLogin && user?.email && user.emailVerified !== false) {
      setPayAfterLogin(false);
      placeOrder();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payAfterLogin, user]);

  const deadlineText = form.deadlineAt
    ? new Date(form.deadlineAt).toLocaleString(lang, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`order-error-${key}`} className="mt-1.5 text-xs font-medium text-destructive">
        {errors[key]}
      </p>
    ) : null;

  if (submitted) {
    return (
      <div
        ref={topRef}
        className="mx-auto max-w-xl scroll-mt-24 rounded-lg border border-border bg-white p-8 text-center sm:p-10"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft text-ink">
          <Check size={28} aria-hidden />
        </span>
        <h1 className="mt-5 font-serif text-3xl font-medium text-ink">{o.receivedTitle}</h1>
        <p className="mt-3 text-muted-foreground">{o.receivedText}</p>
        <dl className="mt-6 grid gap-2 rounded-md bg-secondary p-5 text-start text-sm">
          {submitted.id && (
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{o.orderNumber}</dt>
              <dd className="font-semibold text-ink">#{submitted.id}</dd>
            </div>
          )}
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{o.paper}</dt>
            <dd className="text-ink">
              {shown.paper}, {shown.pages}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{o.due}</dt>
            <dd className="text-ink">{deadlineText}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{o.estimatedTotal}</dt>
            <dd className="font-semibold text-ink">{money(price)}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={href("/profile")}
            className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-ink-soft"
          >
            {o.viewOrders}
          </Link>
          <Link
            href={href("/")}
            className="rounded-md border border-ink px-5 py-3 text-sm font-semibold text-ink hover:bg-secondary"
          >
            {o.backHome}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Step indicator */}
      <ol className="mb-6 flex flex-wrap items-center gap-2 sm:gap-3">
        {o.steps.map((label, i) => (
          <li key={label} className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => i < step && goTo(i)}
              disabled={i > step}
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                i === step
                  ? "border-ink bg-white text-ink shadow-sm"
                  : i < step
                    ? "border-border bg-white text-ink hover:border-ink"
                    : "border-border text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                  i === step
                    ? "bg-ink text-white"
                    : i < step
                      ? "bg-gold text-ink"
                      : "bg-secondary text-muted-foreground",
                )}
              >
                {i < step ? <Check size={13} aria-hidden /> : i + 1}
              </span>
              <span className={i === step ? "" : "hidden sm:inline"}>{label}</span>
            </button>
            {i < STEP_COUNT - 1 && <span className="hidden h-px w-6 bg-border sm:block" aria-hidden />}
          </li>
        ))}
      </ol>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 rounded-lg border border-border bg-white p-5 shadow-sm sm:p-8">
          {step === 0 && (
            <div className="grid gap-6">
              <h1 className="font-serif text-3xl font-medium text-ink">{o.requirementsTitle}</h1>

              <div>
                <p className={labelClass}>{o.typeOfOrder}</p>
                <div
                  role="tablist"
                  aria-label={o.typeOfOrder}
                  className="mt-2 grid w-full grid-cols-2 gap-1 rounded-md border border-border bg-secondary p-1 sm:inline-grid sm:w-auto"
                >
                  {opt.orderTypes(t.options).map((ot) => (
                    <button
                      key={ot.value}
                      type="button"
                      role="tab"
                      aria-selected={form.type === ot.value}
                      onClick={() => switchType(ot.value)}
                      className={cn(
                        "rounded px-3 py-2 text-center text-sm font-semibold leading-tight transition-colors [overflow-wrap:normal] [word-break:keep-all] sm:px-5",
                        form.type === ot.value ? "bg-ink text-white shadow" : "text-muted-foreground hover:text-ink",
                      )}
                    >
                      {ot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="order-paper" className={labelClass}>
                    {o.paperType}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_PAPER_TYPES.filter((v) => PAPER_TYPES[form.type].some((p) => p.value === v)).map((v) => (
                      <Chip key={v} active={form.paper === v} onClick={() => update("paper", v)}>
                        {opt.paperLabel(t.options, v)}
                      </Chip>
                    ))}
                  </div>
                </div>
                <select
                  id="order-paper"
                  className={cn(selectClass, "mt-2")}
                  value={form.paper}
                  onChange={(e) => update("paper", e.target.value)}
                >
                  {opt.groupedPapers(t.options, form.type).map((g) =>
                    g.label ? (
                      <optgroup key={g.label} label={g.label}>
                        {g.items.map((p) => (
                          <option key={p.value} value={p.value}>
                            {p.text}
                          </option>
                        ))}
                      </optgroup>
                    ) : (
                      g.items.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.text}
                        </option>
                      ))
                    ),
                  )}
                </select>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="order-subject" className={labelClass}>
                    {o.subject}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_SUBJECTS.map((s) => (
                      <Chip key={s} active={form.subject === s} onClick={() => update("subject", s)}>
                        {opt.subjectLabel(t.options, s).split(/,| &| et | und | y | e | en /)[0]}
                      </Chip>
                    ))}
                  </div>
                </div>
                {/* A small scrollable list (a native select opens as tall as the screen). */}
                <ListSelect
                  id="order-subject"
                  className="mt-2"
                  value={form.subject}
                  placeholder={o.selectSubject}
                  options={sortedSubjects.map((s) => ({ value: s, label: opt.subjectLabel(t.options, s) }))}
                  onChange={(v) => update("subject", v)}
                  invalid={Boolean(errors.subject)}
                />
                {fieldError("subject")}
                {form.subject && (
                  <div className="mt-3">
                    <label htmlFor="order-subject-other" className="text-sm font-medium text-ink">
                      {o.subjectOther}
                    </label>
                    <input
                      id="order-subject-other"
                      type="text"
                      maxLength={150}
                      value={form.subjectOther}
                      onChange={(e) => update("subjectOther", e.target.value)}
                      placeholder={o.subjectOtherPlaceholder}
                      aria-invalid={Boolean(errors.subjectOther)}
                      className={cn(inputClass, "mt-1.5")}
                    />
                    {fieldError("subjectOther")}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="order-level" className={labelClass}>
                  {o.level}
                </label>
                <select
                  id="order-level"
                  className={cn(selectClass, "mt-2")}
                  value={form.level}
                  onChange={(e) => update("level", e.target.value)}
                >
                  {opt.levels(t.options).map((l) => (
                    <option key={l.value} value={l.value}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="order-language" className={labelClass}>
                  {o.language}
                </label>
                <select
                  id="order-language"
                  className={cn(selectClass, "mt-2")}
                  value={form.language}
                  onChange={(e) => update("language", e.target.value)}
                >
                  {opt.languages(t.options).map((l) => (
                    <option key={l.value} value={l.value}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className={labelClass}>{o.numberOfPages}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <div className="flex items-center rounded-md border border-input">
                    <button
                      type="button"
                      aria-label={t.calculator.fewerPages}
                      onClick={() => update("pages", Math.max(1, form.pages - 1))}
                      disabled={form.pages <= 1}
                      className="px-3.5 py-3 text-ink hover:bg-secondary disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>
                    <PagesInput
                      id="order-pages"
                      label={o.numberOfPages}
                      value={form.pages}
                      onChange={(n) => update("pages", n)}
                      className="w-16 border-x border-input py-3 text-center text-sm font-semibold text-ink tabular-nums focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label={t.calculator.morePages}
                      onClick={() => update("pages", Math.min(MAX_PAGES, form.pages + 1))}
                      className="px-3.5 py-3 text-ink hover:bg-secondary"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    = {shown.words}
                  </span>
                  <div className="flex items-center gap-2 text-sm" role="radiogroup" aria-label={t.calculator.spacing}>
                    <span className="text-muted-foreground">{t.calculator.spacing}</span>
                    {LINE_SPACINGS.map(({ value, label }) => (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={form.spacing === value}
                        title={spacingHint(t.calculator, value)}
                        onClick={() => update("spacing", value)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 tabular-nums transition-colors",
                          form.spacing === value
                            ? "border-ink bg-ink text-white"
                            : "border-border text-muted-foreground hover:border-ink hover:text-ink",
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="order-deadline" className={labelClass}>
                    {o.deadline}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {[...opt.deadlines(t.options, dataAnalysis)].reverse().map((d) => (
                      <Chip
                        key={d.value}
                        active={form.deadlinePreset === d.value}
                        onClick={() => {
                          setPreset(d.value);
                          setDeadlineTouched(true);
                        }}
                      >
                        {d.label}
                      </Chip>
                    ))}
                  </div>
                </div>
                <input
                  id="order-deadline"
                  type="datetime-local"
                  className={cn(inputClass, "mt-2")}
                  value={form.deadlineAt}
                  onChange={(e) => {
                    update("deadlineAt", e.target.value);
                    update("deadlinePreset", "");
                    setDeadlineTouched(true);
                  }}
                  aria-invalid={Boolean(errors.deadlineAt)}
                />
                {fieldError("deadlineAt")}
                {dataAnalysis && (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {fill(o.daDeliveryHint, { days: standardDays })}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-6">
              <h1 className="font-serif text-3xl font-medium text-ink">{o.detailsTitle}</h1>
              <div>
                <label htmlFor="order-topic" className={labelClass}>
                  {o.topic}
                </label>
                <input
                  id="order-topic"
                  className={cn(inputClass, "mt-2")}
                  placeholder={o.topicPlaceholder}
                  value={form.topic}
                  onChange={(e) => update("topic", e.target.value)}
                  aria-invalid={Boolean(errors.topic)}
                />
                <button
                  type="button"
                  onClick={() => update("topic", o.writersChoice)}
                  className="mt-1.5 text-xs font-semibold text-ink underline underline-offset-4"
                >
                  {o.letWriterChoose}
                </button>
                {fieldError("topic")}
              </div>
              <div>
                <label htmlFor="order-instructions" className={labelClass}>
                  {o.instructions}
                </label>
                <textarea
                  id="order-instructions"
                  rows={7}
                  className={cn(inputClass, "mt-2 resize-y")}
                  placeholder={o.instructionsPlaceholder}
                  value={form.instructions}
                  onChange={(e) => update("instructions", e.target.value)}
                  aria-invalid={Boolean(errors.instructions)}
                />
                {fieldError("instructions")}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-references" className={labelClass}>
                    {o.references}
                  </label>
                  <div className="mt-2 flex items-center rounded-md border border-input">
                    <button
                      type="button"
                      aria-label={o.fewerRefs}
                      onClick={() => update("references", Math.max(0, form.references - 1))}
                      disabled={form.references <= 0}
                      className="px-3.5 py-3 text-ink hover:bg-secondary disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      id="order-references"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      max={999}
                      value={form.references}
                      onChange={(e) => update("references", Math.min(999, Math.max(0, Number(e.target.value) || 0)))}
                      className="w-full border-x border-input py-3 text-center text-sm font-semibold text-ink tabular-nums [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      aria-label={o.moreRefs}
                      onClick={() => update("references", Math.min(999, form.references + 1))}
                      className="px-3.5 py-3 text-ink hover:bg-secondary"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">{o.refsHint}</p>
                </div>
                <div>
                  <label htmlFor="order-citation" className={labelClass}>
                    {o.citation}
                  </label>
                  <select
                    id="order-citation"
                    className={cn(selectClass, "mt-2")}
                    value={form.citationStyle}
                    onChange={(e) => update("citationStyle", e.target.value)}
                  >
                    {opt.citationStyles(t.options).map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <p className={labelClass}>{o.files}</p>
                {files.length > 0 && (
                  <ul className="mt-2 space-y-2">
                    {files.map((f, i) => (
                      <li
                        key={`${f.name}-${f.size}-${i}`}
                        className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm"
                      >
                        <FileText size={16} className="shrink-0 text-muted-foreground" aria-hidden />
                        <span className="min-w-0 flex-1 truncate text-ink">{f.name}</span>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {f.size >= 1024 * 1024 ? `${(f.size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))}
                          aria-label={`${o.removeFile}: ${f.name}`}
                          className="shrink-0 rounded p-1 hover:bg-secondary"
                        >
                          <X size={15} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {files.length < MAX_FILES && (
                  <label
                    htmlFor="order-file"
                    className={cn(
                      "mt-2 flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-border px-4 text-center transition-colors hover:border-ink hover:bg-secondary",
                      files.length ? "py-4" : "py-7",
                    )}
                  >
                    <Upload size={20} className="text-gold" aria-hidden />
                    <span className="text-sm font-semibold text-ink">{files.length ? o.addMoreFiles : o.uploadTitle}</span>
                    <span className="text-xs text-muted-foreground">
                      {fill(o.uploadHint, { n: MAX_FILE_MB, max: MAX_FILES })}
                    </span>
                    <input
                      id="order-file"
                      type="file"
                      multiple
                      className="sr-only"
                      onChange={(e) => {
                        onFiles(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </label>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-6">
              <div>
                <h1 className="font-serif text-3xl font-medium text-ink">{o.preferencesTitle}</h1>
                <p className="mt-1.5 text-sm text-muted-foreground">{o.preferencesIntro}</p>
              </div>

              <div role="radiogroup" aria-label={o.tierAria} className="grid gap-3">
                {opt.writerTiers(t.options).map((tier) => {
                  const selected = form.writerTier === tier.value;
                  return (
                    <button
                      key={tier.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => update("writerTier", tier.value)}
                      className={cn(
                        "flex items-start gap-3 rounded-lg border p-4 text-start transition-colors",
                        selected ? "border-ink bg-secondary ring-1 ring-ink" : "border-border hover:border-ink",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                          selected ? "border-ink bg-ink text-white" : "border-border",
                        )}
                        aria-hidden
                      >
                        {selected && <Check size={13} strokeWidth={3} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-ink">{tier.label}</span>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-xs font-semibold",
                              tier.factor === 1 ? "bg-gold-soft text-ink" : "bg-ink text-white",
                            )}
                          >
                            {tier.badge}
                          </span>
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">{tier.note}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {payments.card && payments.bank && (
                <div role="radiogroup" aria-label={o.payMethodTitle}>
                  <p className={labelClass}>{o.payMethodTitle}</p>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {(
                      [
                        ["card", o.payCard, o.payCardHint],
                        ["bank", o.payBank, o.payBankHint],
                      ] as const
                    ).map(([value, title, hint]) => {
                      const selected = payMethod === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setPayMethod(value)}
                          className={cn(
                            "flex items-start gap-3 rounded-lg border p-4 text-start transition-colors",
                            selected ? "border-ink bg-secondary ring-1 ring-ink" : "border-border hover:border-ink/40",
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                              selected ? "border-ink" : "border-muted-foreground/50",
                            )}
                            aria-hidden
                          >
                            {selected && <span className="h-2 w-2 rounded-full bg-ink" />}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-ink">{title}</span>
                            <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{hint}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {!payments.card && payments.bank && (
                <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-muted-foreground">
                  <span className="font-semibold text-ink">{o.payBank}.</span> {o.payBankHint}
                </p>
              )}

              <div>
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span>
                    {o.agreeBefore}{" "}
                    <Link href={href("/terms")} className="font-medium text-ink underline underline-offset-4">
                      {t.footer.terms}
                    </Link>{" "}
                    {t.auth.agreeAnd}{" "}
                    <Link href={href("/privacy")} className="font-medium text-ink underline underline-offset-4">
                      {t.footer.privacy}
                    </Link>
                    .
                  </span>
                </label>
                {fieldError("agreed")}
              </div>
            </div>
          )}

          {/* Price and navigation */}
          {fixHint && Object.keys(errors).length > 0 && (
            <p
              role="alert"
              className="mt-6 flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700"
            >
              <AlertCircle size={16} className="shrink-0" aria-hidden /> {o.fixFields}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">{o.estimatedTotal}</p>
              <p
                className={cn(
                  "font-serif text-3xl font-medium text-ink tabular-nums",
                  !pricesReady && "animate-pulse text-transparent [&>*]:hidden rounded bg-secondary",
                )}
              >
                {money(price)}
                {full !== price && (
                  <span className="ms-2 text-base text-muted-foreground line-through">{money(full)}</span>
                )}
              </p>
            </div>
            <div className="flex gap-3">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-3 text-sm font-semibold text-ink hover:bg-secondary"
                >
                  <ArrowLeft size={16} aria-hidden /> {o.back}
                </button>
              )}
              {step < STEP_COUNT - 1 ? (
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex items-center gap-1.5 rounded-md px-6 py-3 text-sm font-semibold transition-colors bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white hover:brightness-110"
                >
                  {o.nextStep} <ArrowRight size={16} aria-hidden />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submit}
                  disabled={submitting || redirecting || !pricesReady}
                  className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white hover:brightness-110 disabled:opacity-60"
                >
                  {(submitting || redirecting) && (
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      aria-hidden
                    />
                  )}
                  {redirecting ? o.redirectingToPay : submitting ? o.processing : method === "bank" ? o.placeOrderBank : o.proceedToPay}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Order summary */}
        <aside className="rounded-lg border border-border bg-white lg:sticky lg:top-24">
          <div className="flex items-center justify-between rounded-t-lg border-b border-border bg-secondary px-6 py-4">
            <h2 className="font-semibold text-ink">{o.summaryTitle}</h2>
            <FileText size={18} className="text-muted-foreground" aria-hidden />
          </div>
          <div className="px-6 py-5">
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <p>{shown.type}</p>
              <p className="font-medium text-ink">{shown.paper}</p>
              {form.subject && (
                <p>
                  {opt.subjectLabel(t.options, form.subject)}
                  {form.subjectOther.trim() ? ` (${form.subjectOther.trim()})` : ""}
                </p>
              )}
              <p>
                {shown.level} · {shown.pages} ({shown.words})
              </p>
              {deadlineText && <p>{fill(t.profile.due, { date: deadlineText })}</p>}
              <p>{fill(o.writer, { tier: shown.tier })}</p>
            </div>
            <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm">
              {[
                [o.price, money(full)],
                [o.plagiarism, o.free],
                [o.formatting, o.free],
                [o.revisions, o.free],
              ].map(([label, value]) => (
                <li key={label} className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="flex items-center gap-1.5 font-medium text-ink">
                    {value}
                    <Check size={14} className="text-gold" aria-hidden />
                  </span>
                </li>
              ))}
              {full !== price && (
                <li className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">
                    {fill(o.firstOrderDiscount, { n: Math.round(FIRST_ORDER_DISCOUNT * 100) })}
                  </span>
                  <span className="font-medium text-ink">−{money(full - price)}</span>
                </li>
              )}
            </ul>
            <div className="mt-5 flex items-baseline justify-between border-t border-dashed border-border pt-5">
              <span className="text-sm text-muted-foreground">{o.estimatedTotal}</span>
              <span
                className={cn(
                  "font-serif text-3xl font-medium text-ink tabular-nums",
                  !pricesReady && "animate-pulse rounded bg-secondary text-transparent",
                )}
              >
                {money(price)}
              </span>
            </div>
            {volumePercent > 0 && (
              <p className="mt-2 rounded-md bg-amber-50 px-2.5 py-1.5 text-xs leading-relaxed text-amber-900 ring-1 ring-inset ring-amber-200">
                {fill(t.calculator.volumeNote, { percent: volumePercent, pages: volumeFreePages })}
              </p>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              {o.secureNote}
            </p>
          </div>
        </aside>
      </div>

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={() => {
          setLoginOpen(false);
          setPayAfterLogin(true);
        }}
      />
    </div>
  );
}
