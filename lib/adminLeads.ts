// Shared lead data for the admin panel's CRM pages: the lead shape, status
// labels and colours, loaders and small helpers.

export type LeadStatus = "new" | "contacted" | "interested" | "follow_up" | "ordered" | "not_interested";

export interface Lead {
  deal?: import("./deal").Deal;
  paid?: number;
  paidCurrency?: string;
  repliedAt?: string;
  _id: string;
  name: string;
  email: string;
  phone: string;
  status: LeadStatus;
  source: string;
  campaign: string;
  adName: string;
  formName: string;
  platform: string;
  externalId: string;
  answers: { q: string; a: string }[];
  followUpAt?: string;
  orderId?: string;
  leadAt: string;
  createdAt: string;
  updatedAt: string;
  lastContactAt?: string;
  activities?: { _id: string; type: string; text: string; by?: string; createdAt: string }[];
}

export const LEAD_STATUS_META: Record<LeadStatus, { label: string; tone: string }> = {
  new: { label: "New", tone: "lead_new" },
  contacted: { label: "Contacted", tone: "lead_contacted" },
  interested: { label: "Interested", tone: "lead_interested" },
  follow_up: { label: "Follow-up", tone: "lead_follow_up" },
  ordered: { label: "Ordered", tone: "completed" },
  not_interested: { label: "Not interested", tone: "cancelled" },
};
export const LEAD_STATUSES = Object.keys(LEAD_STATUS_META) as LeadStatus[];

/** Is a follow-up due (today or earlier) on a lead that is still open? */
export const followUpDue = (l: Lead, now = Date.now()) => {
  if (!l.followUpAt || l.status === "ordered" || l.status === "not_interested") return false;
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  return Date.parse(l.followUpAt) <= end.getTime();
};

export const leadDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
export const leadDateTime = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
    : "—";

/** wa.me link: digits only (country code included). */
export const whatsappLink = (phone: string, text: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : "";
};

/** Fill {name} and {first_name} in a template for this lead. */
export function fillTemplate(text: string, lead: { name?: string }) {
  const name = (lead.name || "").trim();
  const first = name.split(/\s+/)[0] || "there";
  return text.replace(/\{first_name\}/g, first).replace(/\{name\}/g, name || "there");
}

export async function leadApi<T = Lead>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    credentials: "include",
    cache: "no-store",
    ...init,
    headers: init.body && !(init.body instanceof FormData) ? { "Content-Type": "application/json" } : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data?.message || "Something went wrong"), { data, status: res.status });
  return data as T;
}
