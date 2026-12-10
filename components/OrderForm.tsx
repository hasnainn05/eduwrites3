"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import { ArrowLeft, ArrowRight, Check, FileText, Minus, Plus, Upload, X } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import LoginModal from "@/components/LoginModal";
import { usePrices } from "@/lib/pricingClient";
import { cn } from "@/lib/utils";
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
  groupedPaperTypes,
  POPULAR_PAPER_TYPES,
  POPULAR_SUBJECTS,
  SUBJECTS,
  WRITER_TIERS,
  calculatePrice,
  deadlineFactorForHours,
  findPaperType,
  formatMoney,
  wordsFor,
  type OrderType,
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
  singleSpaced?: boolean;
}

const STEPS = ["Requirements", "Paper details", "Order preferences"] as const;
const DRAFT_KEY = "eduwrites-order-draft";
const MAX_FILE_MB = 10;

type Draft = {
  type: OrderType;
  paper: string;
  subject: string;
  level: string;
  language: string;
  pages: number;
  singleSpaced: boolean;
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
  const initialPreset = DEADLINES.find((d) => d.value === defaults.deadline)?.value ?? "7d";

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Draft>({
    type: initialType,
    paper: findPaperType(initialType, defaults.paper).value,
    subject: "",
    level: LEVELS.some((l) => l.value === defaults.level) ? defaults.level! : "undergraduate",
    language: LANGUAGES.some((l) => l.value === defaults.language) ? defaults.language! : DEFAULT_LANGUAGE,
    pages: Math.min(Math.max(defaults.pages || 1, 1), MAX_PAGES),
    singleSpaced: Boolean(defaults.singleSpaced),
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
  const [file, setFile] = useState<File | null>(null);
  const [agreed, setAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{ id: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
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
    setForm((f) => {
      const next = { ...f, ...(restored || {}) };
      // A calendar date passed from the price calculator wins.
      if (defaults.deadlineAt && new Date(defaults.deadlineAt).getTime() > Date.now()) {
        next.deadlineAt = defaults.deadlineAt;
      } else if (!next.deadlineAt || new Date(next.deadlineAt).getTime() < Date.now()) {
        const preset = DEADLINES.find((d) => d.value === next.deadlinePreset) ?? DEADLINES[1];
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

  const paperType = findPaperType(form.type, form.paper);
  const typeLabel = ORDER_TYPES.find((t) => t.value === form.type)?.label ?? "";
  const levelLabel = LEVELS.find((l) => l.value === form.level)?.label ?? "";
  const hoursLeft = form.deadlineAt
    ? (new Date(form.deadlineAt).getTime() - Date.now()) / 3600_000
    : DEADLINES[1].hours;
  const deadlineFactor = deadlineFactorForHours(Math.max(hoursLeft, 0));
  const words = wordsFor(form.pages, form.singleSpaced);
  const pagesLabel = `${form.pages} ${form.pages === 1 ? "page" : "pages"}`;

  const { prices, ready: pricesReady } = usePrices();
  const { full, price } = useMemo(
    () =>
      calculatePrice({
        type: form.type,
        level: form.level,
        pages: form.pages,
        singleSpaced: form.singleSpaced,
        deadlineFactor,
        writerTier: form.writerTier,
        prices,
      }),
    [form.type, form.level, form.pages, form.singleSpaced, deadlineFactor, form.writerTier, prices],
  );
  const tierLabel = WRITER_TIERS.find((t) => t.value === form.writerTier)?.label ?? "";

  const switchType = (next: OrderType) => {
    setForm((f) => ({
      ...f,
      type: next,
      paper: PAPER_TYPES[next].some((p) => p.value === f.paper) ? f.paper : PAPER_TYPES[next][0].value,
    }));
  };

  const setPreset = (value: string) => {
    const preset = DEADLINES.find((d) => d.value === value);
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
      if (!form.subject) e.subject = "Choose the subject area of your paper.";
      if (!form.deadlineAt || hoursLeft < 12) e.deadlineAt = "Choose a deadline at least 12 hours from now.";
    }
    if (s === 1) {
      if (!form.topic.trim()) e.topic = "Add a topic, or let the writer choose one.";
      if (form.instructions.trim().length < 20)
        e.instructions = "Describe what you need in at least a sentence or two.";
    }
    if (s === 2) {
      if (!agreed) e.agreed = "Please accept the terms to continue.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goTo = (s: number) => {
    setStep(s);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const next = () => {
    if (validate(step)) goTo(step + 1);
  };

  const onFile = (f: File | null) => {
    if (f && f.size > MAX_FILE_MB * 1024 * 1024) {
      toast.error(`Files must be ${MAX_FILE_MB} MB or smaller.`);
      return;
    }
    setFile(f);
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
        form.singleSpaced ? "single" : "double"
      }-spaced)`,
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
    fd.append("wordCount", String(words));
    fd.append("deadline", new Date(form.deadlineAt).toISOString());
    fd.append("budget", String(price));
    fd.append("references", String(form.references));
    fd.append("citationStyle", form.citationStyle);
    fd.append("writerTier", form.writerTier);
    fd.append("singleSpaced", String(form.singleSpaced));
    fd.append("orderType", form.type);
    fd.append("description", description);
    if (file) fd.append("attachment", file);
    // Same id for every try of this checkout, so a retry never makes a duplicate.
    checkoutRef.current ??= crypto.randomUUID();
    fd.append("clientRef", checkoutRef.current);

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
              "Your connection dropped while placing the order. Please check your internet and try again.",
            );
          await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
        }
      }
      if (!res) throw new Error("We couldn't submit your order. Please try again.");
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 401 || data?.needsVerification) {
          setLoginOpen(true);
          return;
        }
        throw new Error(data?.message || "We couldn't submit your order. Please try again.");
      }
      const order = await res.json().catch(() => ({}));
      checkoutRef.current = null;
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      setSubmitted({
        id: String(order?._id || "")
          .slice(-8)
          .toUpperCase(),
      });
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err: any) {
      toast.error(err?.message || "Something went wrong. Please try again.");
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
    ? new Date(form.deadlineAt).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

  const fieldError = (key: string) =>
    errors[key] ? <p className="mt-1.5 text-xs font-medium text-destructive">{errors[key]}</p> : null;

  if (submitted) {
    return (
      <div
        ref={topRef}
        className="mx-auto max-w-xl scroll-mt-24 rounded-lg border border-border bg-white p-8 text-center sm:p-10"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-soft text-ink">
          <Check size={28} aria-hidden />
        </span>
        <h1 className="mt-5 font-serif text-3xl font-medium text-ink">Order received</h1>
        <p className="mt-3 text-muted-foreground">
          Thank you. We&apos;re matching you with a writer and will contact you at{" "}
          <span className="font-medium text-ink">{form.email}</span> within an hour to confirm the details and price.
        </p>
        <dl className="mt-6 grid gap-2 rounded-md bg-secondary p-5 text-left text-sm">
          {submitted.id && (
            <div className="flex justify-between gap-3">
              <dt className="text-muted-foreground">Order number</dt>
              <dd className="font-semibold text-ink">#{submitted.id}</dd>
            </div>
          )}
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Paper</dt>
            <dd className="text-ink">
              {paperType.label}, {pagesLabel}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Due</dt>
            <dd className="text-ink">{deadlineText}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Estimated total</dt>
            <dd className="font-semibold text-ink">{formatMoney(price)}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/orders"
            className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white hover:bg-ink-soft"
          >
            View my orders
          </Link>
          <Link
            href="/"
            className="rounded-md border border-ink px-5 py-3 text-sm font-semibold text-ink hover:bg-secondary"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Step indicator */}
      <ol className="mb-6 flex flex-wrap items-center gap-2 sm:gap-3">
        {STEPS.map((label, i) => (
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
            {i < STEPS.length - 1 && <span className="hidden h-px w-6 bg-border sm:block" aria-hidden />}
          </li>
        ))}
      </ol>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 rounded-lg border border-border bg-white p-5 shadow-sm sm:p-8">
          {step === 0 && (
            <div className="grid gap-6">
              <h1 className="font-serif text-3xl font-medium text-ink">Order requirements</h1>

              <div>
                <p className={labelClass}>Type of order</p>
                <div
                  role="tablist"
                  aria-label="Type of order"
                  className="mt-2 inline-flex rounded-md border border-border bg-secondary p-1"
                >
                  {ORDER_TYPES.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      role="tab"
                      aria-selected={form.type === t.value}
                      onClick={() => switchType(t.value)}
                      className={cn(
                        "rounded px-5 py-2 text-sm font-semibold transition-colors",
                        form.type === t.value ? "bg-ink text-white shadow" : "text-muted-foreground hover:text-ink",
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="order-paper" className={labelClass}>
                    Type of paper
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_PAPER_TYPES.filter((v) => PAPER_TYPES[form.type].some((p) => p.value === v)).map((v) => (
                      <Chip key={v} active={form.paper === v} onClick={() => update("paper", v)}>
                        {findPaperType(form.type, v).label}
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
                  {groupedPaperTypes(form.type).map((g) =>
                    g.label ? (
                      <optgroup key={g.label} label={g.label}>
                        {g.items.map((p) => (
                          <option key={p.value} value={p.value}>
                            {p.label}
                          </option>
                        ))}
                      </optgroup>
                    ) : (
                      g.items.map((p) => (
                        <option key={p.value} value={p.value}>
                          {p.label}
                        </option>
                      ))
                    ),
                  )}
                </select>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="order-subject" className={labelClass}>
                    Subject
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_SUBJECTS.map((s) => (
                      <Chip key={s} active={form.subject === s} onClick={() => update("subject", s)}>
                        {s.split(" & ")[0]}
                      </Chip>
                    ))}
                  </div>
                </div>
                <select
                  id="order-subject"
                  className={cn(selectClass, "mt-2", !form.subject && "text-muted-foreground")}
                  value={form.subject}
                  onChange={(e) => update("subject", e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                >
                  <option value="" disabled>
                    Select your subject area
                  </option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s} className="text-foreground">
                      {s}
                    </option>
                  ))}
                </select>
                {fieldError("subject")}
              </div>

              <div>
                <label htmlFor="order-level" className={labelClass}>
                  Academic level
                </label>
                <select
                  id="order-level"
                  className={cn(selectClass, "mt-2")}
                  value={form.level}
                  onChange={(e) => update("level", e.target.value)}
                >
                  {LEVELS.map((l) => (
                    <option key={l.value} value={l.value}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="order-language" className={labelClass}>
                  Language
                </label>
                <select
                  id="order-language"
                  className={cn(selectClass, "mt-2")}
                  value={form.language}
                  onChange={(e) => update("language", e.target.value)}
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.value} value={l.value}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className={labelClass}>Number of pages</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <div className="flex items-center rounded-md border border-input">
                    <button
                      type="button"
                      aria-label="Fewer pages"
                      onClick={() => update("pages", Math.max(1, form.pages - 1))}
                      disabled={form.pages <= 1}
                      className="px-3.5 py-3 text-ink hover:bg-secondary disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      id="order-pages"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={MAX_PAGES}
                      aria-label="Number of pages"
                      value={form.pages}
                      onChange={(e) => update("pages", Math.min(MAX_PAGES, Math.max(1, Number(e.target.value) || 1)))}
                      className="w-16 border-x border-input py-3 text-center text-sm font-semibold text-ink tabular-nums [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <button
                      type="button"
                      aria-label="More pages"
                      onClick={() => update("pages", Math.min(MAX_PAGES, form.pages + 1))}
                      className="px-3.5 py-3 text-ink hover:bg-secondary"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    = {words.toLocaleString("en-US")} words
                  </span>
                  <div className="flex items-center gap-2 text-sm" role="radiogroup" aria-label="Spacing">
                    {(
                      [
                        [false, "Double-spaced"],
                        [true, "Single-spaced"],
                      ] as const
                    ).map(([value, label]) => (
                      <button
                        key={label}
                        type="button"
                        role="radio"
                        aria-checked={form.singleSpaced === value}
                        onClick={() => update("singleSpaced", value)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 transition-colors",
                          form.singleSpaced === value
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
                    Deadline
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {[...DEADLINES].reverse().map((d) => (
                      <Chip key={d.value} active={form.deadlinePreset === d.value} onClick={() => setPreset(d.value)}>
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
                  }}
                  aria-invalid={Boolean(errors.deadlineAt)}
                />
                {fieldError("deadlineAt")}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-6">
              <h1 className="font-serif text-3xl font-medium text-ink">Paper details</h1>
              <div>
                <label htmlFor="order-topic" className={labelClass}>
                  Topic
                </label>
                <input
                  id="order-topic"
                  className={cn(inputClass, "mt-2")}
                  placeholder="e.g. The impact of social media on adolescent mental health"
                  value={form.topic}
                  onChange={(e) => update("topic", e.target.value)}
                  aria-invalid={Boolean(errors.topic)}
                />
                <button
                  type="button"
                  onClick={() => update("topic", "Writer's choice")}
                  className="mt-1.5 text-xs font-semibold text-ink underline underline-offset-4"
                >
                  Let the writer choose a topic
                </button>
                {fieldError("topic")}
              </div>
              <div>
                <label htmlFor="order-instructions" className={labelClass}>
                  Instructions
                </label>
                <textarea
                  id="order-instructions"
                  rows={7}
                  className={cn(inputClass, "mt-2 resize-y")}
                  placeholder="What does your tutor expect? Include the question or prompt, required structure, citation style, number of sources, and anything to avoid."
                  value={form.instructions}
                  onChange={(e) => update("instructions", e.target.value)}
                  aria-invalid={Boolean(errors.instructions)}
                />
                {fieldError("instructions")}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="order-references" className={labelClass}>
                    Number of references
                  </label>
                  <div className="mt-2 flex items-center rounded-md border border-input">
                    <button
                      type="button"
                      aria-label="Fewer references"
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
                      aria-label="More references"
                      onClick={() => update("references", Math.min(999, form.references + 1))}
                      className="px-3.5 py-3 text-ink hover:bg-secondary"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">Leave at 0 to let the writer decide.</p>
                </div>
                <div>
                  <label htmlFor="order-citation" className={labelClass}>
                    Citation style
                  </label>
                  <select
                    id="order-citation"
                    className={cn(selectClass, "mt-2")}
                    value={form.citationStyle}
                    onChange={(e) => update("citationStyle", e.target.value)}
                  >
                    {CITATION_STYLES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <p className={labelClass}>Files (optional)</p>
                <label
                  htmlFor="order-file"
                  className="mt-2 flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border-2 border-dashed border-border px-4 py-7 text-center transition-colors hover:border-ink hover:bg-secondary"
                >
                  <Upload size={20} className="text-gold" aria-hidden />
                  <span className="text-sm font-semibold text-ink">Upload your rubric, readings or notes</span>
                  <span className="text-xs text-muted-foreground">
                    PDF, Word, PowerPoint, Excel or text, up to {MAX_FILE_MB} MB
                  </span>
                  <input
                    id="order-file"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt,.ppt,.pptx,.xls,.xlsx"
                    className="sr-only"
                    onChange={(e) => onFile(e.target.files?.[0] ?? null)}
                  />
                </label>
                {file && (
                  <div className="mt-2 flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm">
                    <FileText size={16} className="text-muted-foreground" aria-hidden />
                    <span className="min-w-0 flex-1 truncate text-ink">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => setFile(null)}
                      aria-label="Remove file"
                      className="rounded p-1 hover:bg-secondary"
                    >
                      <X size={15} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-6">
              <div>
                <h1 className="font-serif text-3xl font-medium text-ink">Order preferences</h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Choose who writes your paper. You can stay with our best available expert, or upgrade for a
                  higher-rated writer.
                </p>
              </div>

              <div role="radiogroup" aria-label="Writer tier" className="grid gap-3">
                {WRITER_TIERS.map((tier) => {
                  const selected = form.writerTier === tier.value;
                  return (
                    <button
                      key={tier.value}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => update("writerTier", tier.value)}
                      className={cn(
                        "flex items-start gap-3 rounded-lg border p-4 text-left transition-colors",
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

              <div>
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span>
                    I agree to the{" "}
                    <Link href="/terms" className="font-medium text-ink underline underline-offset-4">
                      Terms of service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="font-medium text-ink underline underline-offset-4">
                      Privacy policy
                    </Link>
                    .
                  </span>
                </label>
                {fieldError("agreed")}
              </div>
            </div>
          )}

          {/* Price and navigation */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Estimated total</p>
              <p
                className={cn(
                  "font-serif text-3xl font-medium text-ink tabular-nums",
                  !pricesReady && "animate-pulse text-transparent [&>*]:hidden rounded bg-secondary",
                )}
              >
                {formatMoney(price)}
                {full !== price && (
                  <span className="ml-2 text-base text-muted-foreground line-through">{formatMoney(full)}</span>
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
                  <ArrowLeft size={16} aria-hidden /> Back
                </button>
              )}
              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex items-center gap-1.5 rounded-md px-6 py-3 text-sm font-semibold transition-colors bg-[#ff6d1b] text-white hover:bg-[#f05f0e]"
                >
                  Next step <ArrowRight size={16} aria-hidden />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={submit}
                  disabled={submitting || !pricesReady}
                  className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors bg-[#ff6d1b] text-white hover:bg-[#f05f0e] disabled:opacity-60"
                >
                  {submitting && (
                    <span
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      aria-hidden
                    />
                  )}
                  {submitting ? "Processing…" : "Proceed to pay"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Order summary */}
        <aside className="rounded-lg border border-border bg-white lg:sticky lg:top-24">
          <div className="flex items-center justify-between rounded-t-lg border-b border-border bg-secondary px-6 py-4">
            <h2 className="font-semibold text-ink">Your order summary</h2>
            <FileText size={18} className="text-muted-foreground" aria-hidden />
          </div>
          <div className="px-6 py-5">
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <p>{typeLabel}</p>
              <p className="font-medium text-ink">{paperType.label}</p>
              {form.subject && <p>{form.subject}</p>}
              <p>
                {levelLabel} · {pagesLabel} ({words.toLocaleString("en-US")} words)
              </p>
              {deadlineText && <p>Due {deadlineText}</p>}
              <p>Writer: {tierLabel}</p>
            </div>
            <ul className="mt-5 space-y-2.5 border-t border-border pt-5 text-sm">
              {[
                ["Price", formatMoney(full)],
                ["Plagiarism check", "Free"],
                ["Formatting & references", "Free"],
                ["Unlimited revisions", "Free"],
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
                    First-order discount ({Math.round(FIRST_ORDER_DISCOUNT * 100)}%)
                  </span>
                  <span className="font-medium text-ink">−{formatMoney(full - price)}</span>
                </li>
              )}
            </ul>
            <div className="mt-5 flex items-baseline justify-between border-t border-dashed border-border pt-5">
              <span className="text-sm text-muted-foreground">Estimated total</span>
              <span
                className={cn(
                  "font-serif text-3xl font-medium text-ink tabular-nums",
                  !pricesReady && "animate-pulse rounded bg-secondary text-transparent",
                )}
              >
                {formatMoney(price)}
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Secure checkout on the next step. We confirm every detail before work starts.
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
