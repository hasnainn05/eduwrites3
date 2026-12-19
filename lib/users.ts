// Users in D1. Rows use snake_case; the API keeps the camelCase / `_id`
// shape the pages already expect.
import { getDB, newId, nowIso } from "@/lib/db";

export type Role = "user" | "admin" | "super_admin";

export type UserRow = {
  id: string;
  name: string;
  email: string;
  password_hash: string | null;
  provider: string;
  avatar: string | null;
  role: Role;
  email_verified: number;
  token_version: number;
  created_at: string;
  updated_at: string;
};

/** What the browser is allowed to see about a user. */
export function publicUser(u: UserRow) {
  return {
    _id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    provider: u.provider,
    avatar: u.avatar ?? undefined,
    emailVerified: Boolean(u.email_verified),
    hasPassword: Boolean(u.password_hash),
    createdAt: u.created_at,
  };
}

const normalizeEmail = (email: string) => email.trim().toLowerCase();

export async function findUserById(id: string) {
  const db = await getDB();
  return db.prepare(`SELECT * FROM users WHERE id = ?`).bind(id).first<UserRow>();
}

export async function findUserByEmail(email: string) {
  const db = await getDB();
  return db.prepare(`SELECT * FROM users WHERE email = ?`).bind(normalizeEmail(email)).first<UserRow>();
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash?: string | null;
  provider?: "local" | "google" | "facebook";
  avatar?: string | null;
  role?: Role;
  emailVerified?: boolean;
  locale?: string;
}) {
  const db = await getDB();
  const now = nowIso();
  const id = newId();
  await db
    .prepare(
      `INSERT INTO users (id, name, email, password_hash, provider, avatar, role, email_verified, token_version, created_at, updated_at, locale)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)`,
    )
    .bind(
      id,
      input.name.trim(),
      normalizeEmail(input.email),
      input.passwordHash ?? null,
      input.provider ?? "local",
      input.avatar ?? null,
      input.role ?? "user",
      input.emailVerified ? 1 : 0,
      now,
      now,
      input.locale ?? "en",
    )
    .run();
  return (await findUserById(id))!;
}

type Patch = Partial<Pick<UserRow, "name" | "password_hash" | "avatar" | "role" | "email_verified" | "provider">> & {
  bumpTokenVersion?: boolean;
};

export async function updateUser(id: string, patch: Patch) {
  const db = await getDB();
  const sets: string[] = [];
  const values: unknown[] = [];
  for (const key of ["name", "password_hash", "avatar", "role", "email_verified", "provider"] as const) {
    if (patch[key] !== undefined) {
      sets.push(`${key} = ?`);
      values.push(patch[key]);
    }
  }
  if (patch.bumpTokenVersion) sets.push(`token_version = token_version + 1`);
  sets.push(`updated_at = ?`);
  values.push(nowIso());
  await db
    .prepare(`UPDATE users SET ${sets.join(", ")} WHERE id = ?`)
    .bind(...values, id)
    .run();
  return (await findUserById(id))!;
}

/**
 * The email in SUPER_ADMIN_EMAIL becomes super admin once it is verified, so
 * the first admin can sign up like anyone else. Unverified accounts are never
 * promoted, so nobody can claim the address without its inbox.
 */
export async function applySuperAdmin(user: UserRow): Promise<UserRow> {
  const target = process.env.SUPER_ADMIN_EMAIL;
  if (!target || !user.email_verified) return user;
  if (normalizeEmail(target) !== user.email || user.role === "super_admin") return user;
  return updateUser(user.id, { role: "super_admin" });
}
