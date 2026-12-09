import { NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { issueToken, secondsSinceLast } from "@/lib/authTokens";
import { sendVerificationCode } from "@/lib/email";

const WAIT_SECONDS = 60;

/** Email a new verification code to the signed-in user (at most once a minute). */
export const POST = handle(async () => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  if (user.emailVerified) return NextResponse.json({ ok: true, alreadyVerified: true });

  const since = await secondsSinceLast(user.id, "verify");
  if (since !== null && since < WAIT_SECONDS) {
    return NextResponse.json(
      { message: `Please wait ${WAIT_SECONDS - since} seconds before asking for another code.` },
      { status: 429 },
    );
  }
  const { secret, minutes } = await issueToken(user.id, "verify");
  await sendVerificationCode(user.row.email, user.row.name, secret, minutes);
  return NextResponse.json({ ok: true });
});
