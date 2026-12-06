// Sign in with Apple (server only).
//
// Needs these environment variables (from developer.apple.com):
//   APPLE_CLIENT_ID    – the Services ID, e.g. com.eduwrites.web
//   APPLE_TEAM_ID      – your 10-character Team ID
//   APPLE_KEY_ID       – the Key ID of a "Sign in with Apple" key
//   APPLE_PRIVATE_KEY  – that key's .p8 contents (newlines may be written as \n)
// and NEXT_PUBLIC_APP_URL (the site's https URL; Apple doesn't allow localhost).

import { SignJWT, createRemoteJWKSet, importPKCS8, jwtVerify } from "jose";

const APPLE_ISSUER = "https://appleid.apple.com";
const jwks = createRemoteJWKSet(new URL(`${APPLE_ISSUER}/auth/keys`));

export function appleConfigured() {
  return Boolean(
    process.env.APPLE_CLIENT_ID &&
      process.env.APPLE_TEAM_ID &&
      process.env.APPLE_KEY_ID &&
      process.env.APPLE_PRIVATE_KEY &&
      process.env.NEXT_PUBLIC_APP_URL,
  );
}

export const appleRedirectUri = () => `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/apple/callback`;

/** Apple's "client secret" is a short-lived JWT signed with your .p8 key. */
async function clientSecret() {
  const key = await importPKCS8(process.env.APPLE_PRIVATE_KEY!.replace(/\\n/g, "\n"), "ES256");
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({})
    .setProtectedHeader({ alg: "ES256", kid: process.env.APPLE_KEY_ID! })
    .setIssuer(process.env.APPLE_TEAM_ID!)
    .setIssuedAt(now)
    .setExpirationTime(now + 60 * 5)
    .setAudience(APPLE_ISSUER)
    .setSubject(process.env.APPLE_CLIENT_ID!)
    .sign(key);
}

export type AppleIdentity = { sub: string; email?: string; emailVerified: boolean };

/** Exchange the authorization code and verify the returned identity token. */
export async function exchangeAppleCode(code: string): Promise<AppleIdentity> {
  const res = await fetch(`${APPLE_ISSUER}/auth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.APPLE_CLIENT_ID!,
      client_secret: await clientSecret(),
      code,
      grant_type: "authorization_code",
      redirect_uri: appleRedirectUri(),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.id_token) {
    throw new Error(`Apple token exchange failed: ${data?.error ?? res.status}`);
  }
  const { payload } = await jwtVerify(data.id_token, jwks, {
    issuer: APPLE_ISSUER,
    audience: process.env.APPLE_CLIENT_ID!,
  });
  return {
    sub: String(payload.sub),
    email: typeof payload.email === "string" ? payload.email.toLowerCase() : undefined,
    emailVerified: payload.email_verified === true || payload.email_verified === "true",
  };
}
