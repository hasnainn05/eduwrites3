// Shared order data for the admin panel: the order shape the admin pages
// use, small helpers, and loaders that fall back to realistic sample data in
// demo mode (no database / no admin login on previews).

import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { LEVELS, WRITER_TIERS, CITATION_STYLES } from "@/lib/orderPricing";

export type OrderStatus = "pending" | "in-progress" | "completed" | "cancelled";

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
  paperType?: string;
  academicLevel?: string;
  language?: string;
  subject?: string;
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
  status: OrderStatus;
  createdAt?: string;
  updatedAt?: string;
  /** Set while the order is in "Deleted orders". */
  deletedAt?: string;
  deletedBy?: string;
  /** When it will be removed for good. */
  purgeAt?: string;
}

export const STATUS_META: Record<OrderStatus, { label: string; tone: OrderStatus }> = {
  pending: { label: "Pending", tone: "pending" },
  "in-progress": { label: "Active", tone: "in-progress" },
  completed: { label: "Completed", tone: "completed" },
  cancelled: { label: "Cancelled", tone: "cancelled" },
};

export const orderNo = (id: string) => `#${id.slice(-6).toUpperCase()}`;
export const levelLabel = (v?: string) => LEVELS.find((l) => l.value === v)?.label ?? v ?? "—";
export const tierLabel = (v?: string) => WRITER_TIERS.find((t) => t.value === v)?.label ?? "Best available";
export const citationLabel = (v?: string) =>
  CITATION_STYLES.find((c) => c.value === v)?.label ?? "Writer decides";
/** Active = paid and being worked on. */
export const isActive = (o: AdminOrder) => o.status === "in-progress";
/** Open = still to be delivered (pending or in progress). */
export const isOpen = (o: AdminOrder) => o.status === "pending" || o.status === "in-progress";

/** "Topic: …" is the first line of the description the order form builds. */
export function topicOf(o: AdminOrder) {
  const line = o.description?.split("\n").find((l) => l.startsWith("Topic:"));
  return line ? line.replace(/^Topic:\s*/, "").trim() : "";
}

/** Instructions = description after the blank line the order form inserts. */
export function instructionsOf(o: AdminOrder) {
  const d = o.description ?? "";
  const i = d.indexOf("\n\n");
  return (i >= 0 ? d.slice(i + 2) : d).trim();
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

// ---------------------------------------------------------------------------
// Demo data
// ---------------------------------------------------------------------------

const H = 3_600_000;

export function demoAdminOrders(): AdminOrder[] {
  const now = Date.now();
  const iso = (h: number) => new Date(now + h * H).toISOString();
  const rows: Array<
    [string, string, string, string, string, string, number, OrderStatus, number, number, string, number, string, string?]
  > = [
    // name, email, paperType, service, subject, level, words, status, deadline(h), created(h), tier, refs, style, writer
    ["Olivia Bennett", "olivia.b@example.com", "Dissertation: Literature review", "dissertation", "Psychology", "masters", 3300, "in-progress", 50, -70, "premium", 25, "apa", "Dr. Sofia M."],
    ["Mohammed Al-Farsi", "m.alfarsi@example.com", "Research paper", "research", "Computer Science & IT", "undergraduate", 2200, "in-progress", 9, -60, "standard", 12, "ieee", "Dr. Eleanor W."],
    ["Chloe Martin", "chloe.martin@example.com", "Essay", "essay", "Business & Management", "undergraduate", 1100, "pending", 122, -1, "standard", 6, "harvard"],
    ["Liam O'Connor", "liam.oc@example.com", "Case study", "assignment", "Law", "masters", 1650, "in-progress", -3, -96, "top", 15, "oscola", "Dr. James L."],
    ["Aisha Khan", "aisha.khan@example.com", "Thesis: Methodology", "thesis", "Nursing & Healthcare", "masters", 2750, "in-progress", 20, -40, "premium", 18, "apa", "Dr. Amara O."],
    ["Noah Williams", "noah.w@example.com", "Report", "assignment", "Engineering", "undergraduate", 1650, "pending", 70, -3, "standard", 8, "ieee"],
    ["Sofia Rossi", "sofia.rossi@example.com", "Literature review", "research", "Environmental Science", "phd", 4400, "in-progress", 140, -30, "top", 40, "harvard", "Dr. Henrik B."],
    ["Ethan Clark", "ethan.clark@example.com", "Assignment", "assignment", "Finance & Accounting", "undergraduate", 1375, "completed", -50, -200, "standard", 5, "apa", "Dr. Priya R."],
    ["Priya Nair", "priya.nair@example.com", "Research proposal", "research", "Psychology", "phd", 2750, "completed", -120, -300, "premium", 20, "apa", "Dr. Sofia M."],
    ["Lucas Silva", "lucas.silva@example.com", "Essay", "essay", "Political Science", "undergraduate", 1650, "completed", -26, -150, "standard", 8, "chicago", "Dr. Lucas F."],
    ["Hannah Schmidt", "hannah.s@example.com", "Dissertation (full)", "dissertation", "Medicine & Healthcare", "masters", 13750, "completed", -240, -900, "top", 80, "vancouver", "Dr. Rahul S."],
    ["Daniel Okafor", "daniel.okafor@example.com", "Article", "research", "Business & Management", "masters", 2200, "cancelled", 30, -20, "standard", 10, "apa"],
    ["Emma Johansson", "emma.j@example.com", "Essay", "proofreading", "Sociology", "undergraduate", 2200, "completed", -8, -60, "standard", 0, "any", "Dr. Marcus H."],
    ["Yusuf Demir", "yusuf.d@example.com", "Report", "assignment", "Economics", "undergraduate", 1100, "pending", 30, -0.5, "premium", 6, "harvard"],
  ];
  const prices = [261.36, 151.25, 60.5, 196.02, 214.5, 99.83, 594.0, 75.63, 279.84, 90.75, 1386.0, 121.0, 60.5, 102.3];
  const recent = rows.map((r, i) => {
    const [fullName, email, paperType, service, subject, level, words, status, due, created, tier, refs, style, writer] = r;
    const id = `demo${String(i + 1).padStart(4, "0")}${"a3f7c1e9b2d4".slice(0, 12)}${(0x1a2b3c + i * 7919).toString(16)}`;
    return {
      _id: id,
      fullName,
      email,
      whatsapp: i % 3 === 0 ? "+44 7700 900" + String(100 + i) : undefined,
      service,
      paperType,
      subject,
      academicLevel: level,
      language: "english",
      wordCount: words,
      references: refs,
      citationStyle: style,
      writerTier: tier,
      assignedWriter: writer,
      deadline: iso(due),
      createdAt: iso(created),
      budget: prices[i],
      status,
      description: [
        `Topic: ${
          [
            "The impact of social media on adolescent anxiety",
            "Machine learning approaches to fraud detection",
            "Remote work and employee productivity",
            "Duty of care in negligence claims after Robinson v CC West Yorkshire",
            "Nurse-led interventions for type 2 diabetes",
            "Design of a low-cost water filtration system",
            "Urban heat islands and green infrastructure",
            "Ratio analysis of a FTSE 100 retailer",
            "Mindfulness-based therapy for exam stress",
            "Populism and democratic backsliding in Europe",
            "Antibiotic stewardship in intensive care",
            "Brand loyalty among Gen Z consumers",
            "Gender roles in modern families",
            "Inflation and household spending in the UK",
          ][i]
        }`,
        `Order type: ${service === "proofreading" ? "Editing & Proofreading" : "Writing"}`,
        "",
        "Please follow the attached marking rubric closely. Use recent peer-reviewed sources (last 5–7 years), a clear introduction with aims, and a critical discussion rather than description. My tutor is strict about referencing.",
      ].join("\n"),
      attachments: i % 2 === 0 ? [{ url: "#", filename: "Marking-rubric.pdf" }, { url: "#", filename: "Lecture-notes.docx" }] : [{ url: "#", filename: "Assignment-brief.pdf" }],
      deliverables:
        status === "completed"
          ? [{ url: "#", filename: `${paperType.replace(/[^A-Za-z]+/g, "-")}-final.docx`, uploadedAt: iso(due - 2) }]
          : [],
    };
  });
  return [...recent, ...demoHistory(now)];
}

/** Deterministic older completed orders spread over the past year, so charts
 *  and period filters have realistic data in demo mode. */
function demoHistory(now: number): AdminOrder[] {
  const names = [
    "Grace Lee", "Omar Haddad", "Isabella Costa", "Jack Turner", "Mei Chen", "Arjun Patel",
    "Zara Ahmed", "Felix Wagner", "Nora Lindqvist", "Samuel Adeyemi", "Leah Cohen", "Mateo García",
  ];
  const papers: [string, string, string][] = [
    ["Essay", "essay", "Business & Management"],
    ["Research paper", "research", "Psychology"],
    ["Assignment", "assignment", "Economics"],
    ["Case study", "assignment", "Law"],
    ["Literature review", "research", "Nursing & Healthcare"],
    ["Report", "assignment", "Engineering"],
    ["Dissertation: Methodology", "dissertation", "Education"],
  ];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out: AdminOrder[] = [];
  for (let i = 0; i < 64; i++) {
    const daysAgo = 8 + Math.floor(rnd() * 350);
    const created = now - daysAgo * 86_400_000;
    const [paperType, service, subject] = papers[Math.floor(rnd() * papers.length)];
    const name = names[Math.floor(rnd() * names.length)];
    const status: OrderStatus = rnd() < 0.08 ? "cancelled" : "completed";
    out.push({
      _id: `demoh${(0x2c3d4e + i * 104729).toString(16).padStart(19, "0")}`,
      fullName: name,
      email: name.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.com",
      service,
      paperType,
      subject,
      academicLevel: rnd() < 0.6 ? "undergraduate" : "masters",
      language: "english",
      wordCount: 275 * (3 + Math.floor(rnd() * 12)),
      writerTier: rnd() < 0.7 ? "standard" : rnd() < 0.5 ? "premium" : "top",
      deadline: new Date(created + (3 + Math.floor(rnd() * 10)) * 86_400_000).toISOString(),
      createdAt: new Date(created).toISOString(),
      budget: Math.round((45 + rnd() * 320) * 100) / 100,
      status,
      description: "Topic: Sample order\n\nSample instructions.",
      attachments: [],
      deliverables: status === "completed" ? [{ url: "#", filename: "Final.docx" }] : [],
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Loaders
// ---------------------------------------------------------------------------

export type LoadResult<T> = { data: T; demo: boolean };

export async function loadAdminOrders(): Promise<LoadResult<AdminOrder[]>> {
  try {
    const res = await fetch("/api/orders/admin", { credentials: "include" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) return { data, demo: false };
    }
  } catch {
    /* fall through */
  }
  return DEMO_BYPASS_AUTH ? { data: demoAdminOrders(), demo: true } : { data: [], demo: false };
}

export async function loadAdminOrder(id: string): Promise<LoadResult<AdminOrder | null>> {
  if (!id.startsWith("demo")) {
    try {
      const res = await fetch(`/api/orders/${id}`, { credentials: "include" });
      if (res.ok) return { data: await res.json(), demo: false };
    } catch {
      /* fall through */
    }
  }
  if (DEMO_BYPASS_AUTH) {
    return { data: demoAdminOrders().find((o) => o._id === id) ?? null, demo: true };
  }
  return { data: null, demo: false };
}
