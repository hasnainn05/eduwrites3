import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_DAYS, signToken, verifyToken } from "@/lib/jwt";
import { findUserById, publicUser, type UserRow } from "@/lib/users";
import { NoDatabaseError } from "@/lib/db";

/** Student session. */
export const SESSION_COOKIE = "token";
/** Admin session, kept separate so an admin login doesn't sign in the student site. */
export const ADMIN_COOKIE = "admin_token";

export type Scope = "user" | "admin";
const cookieFor = (scope: Scope) => (scope === "admin" ? ADMIN_COOKIE : SESSION_COOKIE);
const isAdminRow = (u: { role: string }) => u.role === "admin" || u.role === "super_admin";

export type AuthUser = {
  id: string;
  role: string;
  name?: string;
  email?: string;
  emailVerified: boolean;
  row: UserRow;
};

/**
 * The signed-in user for the student site ("user") or the admin panel
 * ("admin"). Each has its own cookie. The role is read from the database on
 * every request, so role changes apply at once; a token from before a
 * password change (older token_version) is rejected; and a student cookie
 * never works for an admin account or the other way round.
 */
export async function getUserFromToken(scope: Scope = "user"): Promise<AuthUser | null> {
  const token = (await cookies()).get(cookieFor(scope))?.value;
  if (!token) return null;
  let payload: { userId?: string; v?: number; iat?: number };
  try {
    ({ payload } = (await verifyToken(token)) as { payload: { userId?: string; v?: number; iat?: number } });
  } catch {
    return null;
  }
  if (!payload.userId) return null;
  const user = await findUserById(payload.userId);
  if (!user || (payload.v ?? 0) !== user.token_version) return null;
  if (isAdminRow(user) !== (scope === "admin")) return null;
  // Stay signed in while active: once a day, renew the session for another
  // SESSION_DAYS. (Only possible in route handlers; elsewhere it's skipped.)
  if (payload.iat && Date.now() / 1000 - payload.iat > RENEW_AFTER_SECONDS) {
    try {
      (await cookies()).set(cookieFor(scope), await signToken(user.id, user.token_version), cookieOptions());
    } catch {
      /* read-only context */
    }
  }
  return {
    id: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    emailVerified: Boolean(user.email_verified),
    row: user,
  };
}

export function isAdminRole(role?: string): boolean {
  return role === "admin" || role === "super_admin";
}

export function isSuperAdmin(role?: string): boolean {
  return role === "super_admin";
}

/** The current user if they may use the admin panel, otherwise null. */
export async function requireAdmin(): Promise<AuthUser | null> {
  const user = await getUserFromToken("admin");
  if (!user || !isAdminRole(user.role)) return null;
  return user;
}

export function forbidden() {
  return NextResponse.json({ message: "Forbidden" }, { status: 403 });
}

export function unauthorized() {
  return NextResponse.json({ message: "Please log in." }, { status: 401 });
}

const RENEW_AFTER_SECONDS = 60 * 60 * 24;

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    // "lax" so the cookie is sent when Google sends the visitor back here.
    sameSite: "lax" as const,
    maxAge: 60 * 60 * 24 * SESSION_DAYS,
    path: "/",
  };
}

/**
 * Sign the user in: admins get the admin cookie, students the student
 * cookie. The two are independent, so signing in to one never signs you out
 * of the other.
 */
export async function setSession(res: NextResponse, user: UserRow) {
  const scope: Scope = isAdminRow(user) ? "admin" : "user";
  res.cookies.set(cookieFor(scope), await signToken(user.id, user.token_version), cookieOptions());
  return res;
}

export function clearSession(res: NextResponse, scope?: Scope) {
  for (const s of scope ? [scope] : (["user", "admin"] as Scope[])) {
    res.cookies.set(cookieFor(s), "", { httpOnly: true, expires: new Date(0), path: "/" });
  }
  return res;
}

/** JSON response with the user and a fresh session cookie. */
export async function sessionResponse(user: UserRow, extra: Record<string, unknown> = {}, status = 200) {
  return setSession(NextResponse.json({ user: publicUser(user), ...extra }, { status }), user);
}

/**
 * Wrap a route handler so a missing database (e.g. on a preview without
 * Cloudflare) returns 503 instead of crashing, and other errors return 500.
 */
export function handle<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      const res = await fn(...args);
      // Account and order data must never be cached by browsers or CDNs.
      if (!res.headers.has("Cache-Control")) {
        try {
          res.headers.set("Cache-Control", "private, no-store");
        } catch {
          /* immutable headers (e.g. a streamed file) */
        }
      }
      return res;
    } catch (err) {
      if (err instanceof NoDatabaseError) {
        return NextResponse.json({ message: err.message, noDatabase: true }, { status: 503 });
      }
      console.error(err);
      return NextResponse.json({ message: "Something went wrong. Please try again." }, { status: 500 });
    }
  };
}
