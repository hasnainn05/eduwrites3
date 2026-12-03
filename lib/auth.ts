import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import User from "@/models/user-model";
import { connectDB } from "@/lib/db";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export type AuthUser = {
  id: string;
  role: string;
  name?: string;
  email?: string;
};

/**
 * Resolve the signed-in user from the `token` cookie.
 *
 * The token is signed by `lib/jwt.ts` (jose, HS256) with a `{ userId }`
 * payload, so we verify it the same way and then load the user from the
 * database. Reading the role from the DB (rather than trusting a claim baked
 * into the token) means role changes take effect immediately and a stale
 * token can never grant admin access.
 */
export async function getUserFromToken(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret);
    const userId = payload.userId as string | undefined;
    if (!userId) return null;

    await connectDB();
    const user = await User.findById(userId).select("role name email");
    if (!user) return null;

    return {
      id: user._id.toString(),
      role: (user.role as string) ?? "user",
      name: user.name,
      email: user.email,
    };
  } catch {
    return null;
  }
}

/** Roles allowed to manage the admin panel (services, pricing, orders, …). */
export function isAdminRole(role?: string): boolean {
  return role === "admin" || role === "super_admin";
}

export function isSuperAdmin(role?: string): boolean {
  return role === "super_admin";
}

/**
 * Return the current user only if they may use the admin panel, otherwise
 * null. Use at the top of every admin API route:
 *
 *   const admin = await requireAdmin();
 *   if (!admin) return forbidden();
 */
export async function requireAdmin(): Promise<AuthUser | null> {
  const user = await getUserFromToken();
  if (!user || !isAdminRole(user.role)) return null;
  return user;
}

/** Standard 403 response for non-admin callers. */
export function forbidden() {
  return Response.json({ message: "Forbidden" }, { status: 403 });
}
