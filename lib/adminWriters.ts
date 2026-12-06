// Writers for the admin panel. Uses the /api/admin/writers API; in demo mode
// (no database / no admin login on previews) writers are kept in this
// browser's localStorage so adding one in Settings and assigning it to an
// order works end to end.

import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { writers as homeWriters } from "@/lib/homeContent";

export interface Writer {
  _id: string;
  name: string;
  degree: string;
  subjects: string[];
  email: string;
  whatsapp: string;
  active: boolean;
}

export type WriterInput = Omit<Writer, "_id">;

const KEY = "eduwrites-demo-writers";

function demoSeed(): Writer[] {
  return homeWriters.map((w, i) => ({
    _id: `demo-writer-${i + 1}`,
    name: w.name,
    degree: w.degree,
    subjects: w.subjects,
    email: "",
    whatsapp: "",
    active: true,
  }));
}

function readDemo(): Writer[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* storage unavailable */
  }
  return demoSeed();
}

function writeDemo(list: Writer[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable */
  }
}

const sortWriters = (list: Writer[]) =>
  [...list].sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name));

async function api(url: string, init?: RequestInit) {
  const res = await fetch(url, {
    ...init,
    credentials: "include",
    headers: init?.body ? { "Content-Type": "application/json" } : undefined,
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

/** Is this a rejection that means "no real admin backend here"? */
const demoFallback = (res: Response) =>
  DEMO_BYPASS_AUTH && (res.status === 401 || res.status === 403 || res.status >= 500);

export async function loadWriters(): Promise<{ data: Writer[]; demo: boolean }> {
  try {
    const { res, data } = await api("/api/admin/writers");
    if (res.ok && Array.isArray(data)) return { data: sortWriters(data), demo: false };
    if (!demoFallback(res)) return { data: [], demo: false };
  } catch {
    if (!DEMO_BYPASS_AUTH) return { data: [], demo: false };
  }
  return { data: sortWriters(readDemo()), demo: true };
}

export async function createWriter(input: WriterInput, demo: boolean): Promise<Writer> {
  if (!demo) {
    const { res, data } = await api("/api/admin/writers", { method: "POST", body: JSON.stringify(input) });
    if (!res.ok) throw new Error(data?.message || "Couldn't add the writer");
    return data;
  }
  const writer: Writer = { ...input, _id: `demo-writer-${Date.now()}` };
  writeDemo([...readDemo(), writer]);
  return writer;
}

export async function updateWriter(id: string, patch: Partial<WriterInput>, demo: boolean): Promise<Writer> {
  if (!demo) {
    const { res, data } = await api(`/api/admin/writers/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
    if (!res.ok) throw new Error(data?.message || "Couldn't save the writer");
    return data;
  }
  const list = readDemo().map((w) => (w._id === id ? { ...w, ...patch } : w));
  writeDemo(list);
  return list.find((w) => w._id === id)!;
}

export async function deleteWriter(id: string, demo: boolean): Promise<void> {
  if (!demo) {
    const { res, data } = await api(`/api/admin/writers/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(data?.message || "Couldn't remove the writer");
    return;
  }
  writeDemo(readDemo().filter((w) => w._id !== id));
}
