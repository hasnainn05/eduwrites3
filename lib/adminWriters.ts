// Writers for the admin panel, via the /api/admin/writers API.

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

const sortWriters = (list: Writer[]) =>
  [...list].sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name));

async function api(url: string, init: RequestInit | undefined, failure: string) {
  const res = await fetch(url, {
    ...init,
    credentials: "include",
    headers: init?.body ? { "Content-Type": "application/json" } : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || failure);
  return data;
}

export async function loadWriters(): Promise<Writer[]> {
  try {
    const data = await api("/api/admin/writers", undefined, "Couldn't load writers");
    return Array.isArray(data) ? sortWriters(data) : [];
  } catch {
    return [];
  }
}

export const createWriter = (input: WriterInput): Promise<Writer> =>
  api("/api/admin/writers", { method: "POST", body: JSON.stringify(input) }, "Couldn't add the writer");

export const updateWriter = (id: string, patch: Partial<WriterInput>): Promise<Writer> =>
  api(`/api/admin/writers/${id}`, { method: "PATCH", body: JSON.stringify(patch) }, "Couldn't save the writer");

export const deleteWriter = (id: string): Promise<void> =>
  api(`/api/admin/writers/${id}`, { method: "DELETE" }, "Couldn't remove the writer");
