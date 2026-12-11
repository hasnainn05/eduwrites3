import { SignJWT, jwtVerify } from "jose";

// Read lazily: on Cloudflare, secrets are filled into process.env per request.
function secret() {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error("JWT_SECRET is not set");
  return new TextEncoder().encode(s);
}

/**
 * Sessions last a year and are renewed (once a day) while in use, so people
 * stay signed in until they log out or change their password (see lib/auth.ts).
 */
export const SESSION_DAYS = 365;

/**
 * Sign a session token. `v` is the user's token_version: changing or
 * resetting the password bumps it, which signs out every other session.
 */
export async function signToken(userId: string, v = 0) {
  return await new SignJWT({ userId, v })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secret());
}

export async function verifyToken(token: string) {
  return await jwtVerify(token, secret());
}
