import { NextRequest, NextResponse } from "next/server";
import { appUrl } from "@/lib/email";
import { safeNextPath } from "@/lib/safeNext";
import { localePath, splitLocale } from "@/lib/i18n/config";

const STATE_COOKIE = "fb_state";

/** Start "Continue with Facebook". `?next=/order` is where to land afterwards. */
export async function GET(req: NextRequest) {
  const appId = process.env.FACEBOOK_APP_ID;
  const next = safeNextPath(req.nextUrl.searchParams.get("next"));
  if (!appId || !process.env.FACEBOOK_APP_SECRET) {
    const { lang } = splitLocale(next);
    return NextResponse.redirect(new URL(`${localePath(lang, "/login")}?error=facebook_unavailable`, req.url));
  }

  const state = crypto.randomUUID();
  const params = new URLSearchParams({
    client_id: appId,
    redirect_uri: `${appUrl(req)}/api/auth/facebook/callback`,
    response_type: "code",
    scope: "public_profile,email",
    state,
  });
  // Unversioned: Facebook uses the app's own API version.
  const res = NextResponse.redirect(`https://www.facebook.com/dialog/oauth?${params}`);
  // Checked on the way back to stop forged sign-in links (CSRF).
  res.cookies.set(STATE_COOKIE, JSON.stringify({ state, next }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/api/auth/facebook",
  });
  return res;
}
