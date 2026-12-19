import { NextRequest, NextResponse } from "next/server";
import { setSession } from "@/lib/auth";
import { appUrl } from "@/lib/email";
import { applySuperAdmin, createUser, findUserByEmail, updateUser } from "@/lib/users";
import { safeNextPath } from "@/lib/safeNext";
import { localePath, splitLocale } from "@/lib/i18n/config";

const STATE_COOKIE = "fb_state";
const GRAPH = "https://graph.facebook.com";

/** Back to the login page, in the language the student started from. */
function fail(req: NextRequest, reason: string, next?: string) {
  const { lang } = splitLocale(safeNextPath(next));
  const res = NextResponse.redirect(new URL(`${localePath(lang, "/login")}?error=${reason}`, req.url));
  res.cookies.set(STATE_COOKIE, "", { expires: new Date(0), path: "/api/auth/facebook" });
  return res;
}

/** appsecret_proof: proves the token is used by our server (HMAC-SHA256 of the token). */
async function secretProof(token: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(token));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  let saved: { state?: string; next?: string } = {};
  try {
    saved = JSON.parse(req.cookies.get(STATE_COOKIE)?.value ?? "{}");
  } catch {}
  // The student cancelled on Facebook, or the link was not ours.
  if (!code || !state || state !== saved.state) return fail(req, "facebook", saved.next);

  const appId = process.env.FACEBOOK_APP_ID ?? "";
  const secret = process.env.FACEBOOK_APP_SECRET ?? "";
  try {
    const tokenRes = await fetch(
      `${GRAPH}/oauth/access_token?${new URLSearchParams({
        client_id: appId,
        client_secret: secret,
        redirect_uri: `${appUrl(req)}/api/auth/facebook/callback`,
        code,
      })}`,
    );
    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenRes.ok || !tokenData.access_token) return fail(req, "facebook", saved.next);

    const token = tokenData.access_token;
    const profileRes = await fetch(
      `${GRAPH}/me?${new URLSearchParams({
        fields: "id,name,email",
        access_token: token,
        appsecret_proof: await secretProof(token, secret),
      })}`,
    );
    const profile = (await profileRes.json()) as { id?: string; name?: string; email?: string };
    if (!profileRes.ok || !profile.id) return fail(req, "facebook", saved.next);
    // Facebook shares only a confirmed email, and none for accounts made with a phone number.
    const email = profile.email?.trim().toLowerCase();
    if (!email) return fail(req, "facebook_noemail", saved.next);

    let user = await findUserByEmail(email);
    if (!user) {
      user = await createUser({
        name: profile.name || email.split("@")[0],
        email,
        provider: "facebook",
        emailVerified: true,
        locale: splitLocale(safeNextPath(saved.next)).lang,
      });
    } else if (!user.email_verified) {
      // Facebook has confirmed this address belongs to them.
      user = await updateUser(user.id, { email_verified: 1 });
    }
    user = await applySuperAdmin(user);

    // Admins go to the admin panel; their login doesn't sign in the student site.
    const isAdmin = user.role === "admin" || user.role === "super_admin";
    const dest = isAdmin ? "/admin/dashboard" : safeNextPath(saved.next);
    const res = NextResponse.redirect(new URL(dest, req.url));
    res.cookies.set(STATE_COOKIE, "", { expires: new Date(0), path: "/api/auth/facebook" });
    return setSession(res, user);
  } catch (err) {
    console.error("Facebook sign-in failed:", err);
    return fail(req, "facebook", saved.next);
  }
}
