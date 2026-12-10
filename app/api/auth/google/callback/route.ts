import { NextRequest, NextResponse } from "next/server";
import { setSession } from "@/lib/auth";
import { appUrl } from "@/lib/email";
import { applySuperAdmin, createUser, findUserByEmail, updateUser } from "@/lib/users";
import { safeNextPath } from "@/lib/safeNext";
import { localePath, splitLocale } from "@/lib/i18n/config";

const STATE_COOKIE = "g_state";

/** Back to the login page, in the language the student started from. */
function fail(req: NextRequest, reason: string, next?: string) {
  const { lang } = splitLocale(safeNextPath(next));
  const res = NextResponse.redirect(new URL(`${localePath(lang, "/login")}?error=${reason}`, req.url));
  res.cookies.set(STATE_COOKIE, "", { expires: new Date(0), path: "/api/auth/google" });
  return res;
}

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  let saved: { state?: string; next?: string } = {};
  try {
    saved = JSON.parse(req.cookies.get(STATE_COOKIE)?.value ?? "{}");
  } catch {}
  if (!code || !state || state !== saved.state) return fail(req, "google", saved.next);

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID ?? "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
        redirect_uri: `${appUrl(req)}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });
    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenRes.ok || !tokenData.access_token) return fail(req, "google", saved.next);

    const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = (await profileRes.json()) as {
      email?: string;
      email_verified?: boolean;
      name?: string;
      picture?: string;
    };
    if (!profileRes.ok || !profile.email || !profile.email_verified) return fail(req, "google", saved.next);

    let user = await findUserByEmail(profile.email);
    if (!user) {
      user = await createUser({
        name: profile.name || profile.email.split("@")[0],
        email: profile.email,
        provider: "google",
        avatar: profile.picture ?? null,
        emailVerified: true,
        locale: splitLocale(safeNextPath(saved.next)).lang,
      });
    } else if (!user.email_verified || !user.avatar) {
      // Google has confirmed this address belongs to them.
      user = await updateUser(user.id, { email_verified: 1, avatar: user.avatar ?? profile.picture ?? null });
    }
    user = await applySuperAdmin(user);

    // Admins go to the admin panel; their login doesn't sign in the student site.
    const isAdmin = user.role === "admin" || user.role === "super_admin";
    const dest = isAdmin ? "/admin/dashboard" : safeNextPath(saved.next);
    const res = NextResponse.redirect(new URL(dest, req.url));
    res.cookies.set(STATE_COOKIE, "", { expires: new Date(0), path: "/api/auth/google" });
    return setSession(res, user);
  } catch (err) {
    console.error("Google sign-in failed:", err);
    return fail(req, "google", saved.next);
  }
}
