import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_DAYS, signToken, verifyToken } from "@/lib/jwt";
import { findUserById, publicUser, type UserRow } from "@/lib/users";
import { NoDatabaseError } from "@/lib/db";

export const SESSION_COOKIE = "token";

export type AuthUser = {
  id: string;
  role: string;
  name?: string;
  email?: string;
  emailVerified: boolean;
  row: UserRow;
};

/**
 * The signed-in user, from the session cookie. The role is read from the
 * database on every request, so role changes apply at once, and a token from
 * before a password change (older token_version) is rejected.
 */
export async function getUserFromToken(): Promise<AuthUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  let payload: { userId?: string; v?: number };
  try {
    ({ payload } = (await verifyToken(token)) as { payload: { userId?: string; v?: number } });
  } catch {
    return null;
  }
  if (!payload.userId) return null;
  const user = await findUserById(payload.userId);
  if (!user || (payload.v ?? 0) !== user.token_version) return null;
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
  const user = await getUserFromToken();
  if (!user || !isAdminRole(user.role)) return null;
  return user;
}

export function forbidden() {
  return NextResponse.json({ message: "Forbidden" }, { status: 403 });
}

export function unauthorized() {
  return NextResponse.json({ message: "Please log in." }, { status: 401 });
}

/** Sign the user in: set the session cookie on `res`. */
export async function setSession(res: NextResponse, user: UserRow) {
  res.cookies.set(SESSION_COOKIE, await signToken(user.id, user.token_version), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    // "lax" so the cookie is sent when Google sends the visitor back here.
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * SESSION_DAYS,
    path: "/",
  });
  return res;
}

export function clearSession(res: NextResponse) {
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, expires: new Date(0), path: "/" });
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
      return await fn(...args);
    } catch (err) {
      if (err instanceof NoDatabaseError) {
        return NextResponse.json({ message: err.message, noDatabase: true }, { status: 503 });
      }
      console.error(err);
      return NextResponse.json({ message: "Something went wrong. Please try again." }, { status: 500 });
    }
  };
}
