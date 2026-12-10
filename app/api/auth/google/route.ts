import { NextRequest, NextResponse } from "next/server";
import { appUrl } from "@/lib/email";
import { safeNextPath } from "@/lib/safeNext";
import { localePath, splitLocale } from "@/lib/i18n/config";

const STATE_COOKIE = "g_state";

/** Start "Continue with Google". `?next=/order` is where to land afterwards. */
export async function GET(req: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    const { lang } = splitLocale(safeNextPath(req.nextUrl.searchParams.get("next")));
    return NextResponse.redirect(new URL(`${localePath(lang, "/login")}?error=google_unavailable`, req.url));
  }

  const state = crypto.randomUUID();
  const next = safeNextPath(req.nextUrl.searchParams.get("next"));
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${appUrl(req)}/api/auth/google/callback`,
    response_type: "code",
    scope: "openid email profile",
    prompt: "select_account",
    state,
  });
  const res = NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
  // Checked on the way back to stop forged sign-in links (CSRF).
  res.cookies.set(STATE_COOKIE, JSON.stringify({ state, next }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/api/auth/google",
  });
  return res;
}
