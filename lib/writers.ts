// Writers the team assigns to orders (Admin > Writers).
import { getDB, newId, nowIso } from "@/lib/db";

type WriterRow = {
  id: string;
  name: string;
  degree: string;
  subjects: string;
  email: string;
  whatsapp: string;
  active: number;
  created_at: string;
  updated_at: string;
};

export type WriterInput = {
  name: string;
  degree: string;
  subjects: string[];
  email: string;
  whatsapp: string;
  active: boolean;
};

const out = (w: WriterRow) => ({
  _id: w.id,
  name: w.name,
  degree: w.degree,
  subjects: JSON.parse(w.subjects || "[]") as string[],
  email: w.email,
  whatsapp: w.whatsapp,
  active: Boolean(w.active),
  createdAt: w.created_at,
  updatedAt: w.updated_at,
});

export async function listWriters() {
  const db = await getDB();
  const { results } = await db
    .prepare(`SELECT * FROM writers ORDER BY active DESC, name COLLATE NOCASE`)
    .all<WriterRow>();
  return results.map(out);
}

async function getWriter(id: string) {
  const db = await getDB();
  const row = await db.prepare(`SELECT * FROM writers WHERE id = ?`).bind(id).first<WriterRow>();
  return row ? out(row) : null;
}

export async function createWriter(w: WriterInput) {
  const db = await getDB();
  const id = newId();
  const now = nowIso();
  await db
    .prepare(
      `INSERT INTO writers (id, name, degree, subjects, email, whatsapp, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(id, w.name, w.degree, JSON.stringify(w.subjects), w.email, w.whatsapp, w.active ? 1 : 0, now, now)
    .run();
  return getWriter(id);
}

export async function updateWriter(id: string, patch: Partial<WriterInput>) {
  const db = await getDB();
  const sets: string[] = [];
  const values: unknown[] = [];
  for (const [k, v] of Object.entries(patch)) {
    if (v === undefined) continue;
    sets.push(`${k} = ?`);
    values.push(k === "subjects" ? JSON.stringify(v) : k === "active" ? (v ? 1 : 0) : v);
  }
  if (sets.length) {
    sets.push("updated_at = ?");
    values.push(nowIso());
    await db
      .prepare(`UPDATE writers SET ${sets.join(", ")} WHERE id = ?`)
      .bind(...values, id)
      .run();
  }
  return getWriter(id);
}

export async function deleteWriter(id: string) {
  const db = await getDB();
  const res = await db.prepare(`DELETE FROM writers WHERE id = ?`).bind(id).run();
  return res.meta.changes > 0;
}
