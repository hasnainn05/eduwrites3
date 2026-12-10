// One-time codes and links for email verification and password reset.
// Only a SHA-256 hash of each code/token is stored.
import { getDB } from "@/lib/db";

export type TokenPurpose = "verify" | "reset";

const CODE_MINUTES = 15;
const RESET_MINUTES = 60;
const MAX_CODE_ATTEMPTS = 5;

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function randomCode() {
  const n = crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000;
  return n.toString().padStart(6, "0");
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Seconds since the user's last code/link of this kind, or null if none. */
export async function secondsSinceLast(userId: string, purpose: TokenPurpose) {
  const db = await getDB();
  const row = await db
    .prepare(`SELECT MAX(created_at) AS t FROM auth_tokens WHERE user_id = ? AND purpose = ?`)
    .bind(userId, purpose)
    .first<{ t: number | null }>();
  return row?.t ? Math.floor((Date.now() - row.t) / 1000) : null;
}

/** Replace any earlier ones and issue a new code (verify) or link token (reset). */
export async function issueToken(userId: string, purpose: TokenPurpose) {
  const db = await getDB();
  const secret = purpose === "verify" ? randomCode() : randomToken();
  // A verification code is only 6 digits, so it is hashed with the user id.
  const id = await sha256(purpose === "verify" ? `${userId}:${secret}` : secret);
  const minutes = purpose === "verify" ? CODE_MINUTES : RESET_MINUTES;
  const now = Date.now();
  await db.batch([
    db.prepare(`DELETE FROM auth_tokens WHERE user_id = ? AND purpose = ?`).bind(userId, purpose),
    db
      .prepare(
        `INSERT INTO auth_tokens (id, user_id, purpose, attempts, expires_at, created_at) VALUES (?, ?, ?, 0, ?, ?)`,
      )
      .bind(id, userId, purpose, now + minutes * 60_000, now),
  ]);
  return { secret, minutes };
}

/**
 * Check a 6-digit verification code. Each wrong guess counts; after
 * MAX_CODE_ATTEMPTS the code stops working and a new one must be sent.
 */
export async function checkVerifyCode(userId: string, code: string): Promise<"ok" | "wrong" | "expired"> {
  const db = await getDB();
  const current = await db
    .prepare(`SELECT id, attempts, expires_at FROM auth_tokens WHERE user_id = ? AND purpose = 'verify'`)
    .bind(userId)
    .first<{ id: string; attempts: number; expires_at: number }>();
  if (!current || current.expires_at < Date.now() || current.attempts >= MAX_CODE_ATTEMPTS) return "expired";
  const id = await sha256(`${userId}:${code.trim()}`);
  if (id !== current.id) {
    await db.prepare(`UPDATE auth_tokens SET attempts = attempts + 1 WHERE id = ?`).bind(current.id).run();
    return current.attempts + 1 >= MAX_CODE_ATTEMPTS ? "expired" : "wrong";
  }
  await db.prepare(`DELETE FROM auth_tokens WHERE user_id = ? AND purpose = 'verify'`).bind(userId).run();
  return "ok";
}

/** Use up a password-reset token; returns the user id, or null if invalid/expired. */
export async function consumeResetToken(token: string): Promise<string | null> {
  const db = await getDB();
  const id = await sha256(token);
  const row = await db
    .prepare(`SELECT user_id, expires_at FROM auth_tokens WHERE id = ? AND purpose = 'reset'`)
    .bind(id)
    .first<{ user_id: string; expires_at: number }>();
  if (!row) return null;
  await db.prepare(`DELETE FROM auth_tokens WHERE user_id = ? AND purpose = 'reset'`).bind(row.user_id).run();
  return row.expires_at < Date.now() ? null : row.user_id;
}
