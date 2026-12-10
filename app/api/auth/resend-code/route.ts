import { NextResponse } from "next/server";
import { getUserFromToken, handle, unauthorized } from "@/lib/auth";
import { issueToken, secondsSinceLast } from "@/lib/authTokens";
import { sendVerificationCode } from "@/lib/email";
import { apiText, requestLang } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/format";

const WAIT_SECONDS = 60;

/** Email a new verification code to the signed-in user (at most once a minute). */
export const POST = handle(async (req: Request) => {
  const user = await getUserFromToken();
  if (!user) return unauthorized();
  if (user.emailVerified) return NextResponse.json({ ok: true, alreadyVerified: true });

  const since = await secondsSinceLast(user.id, "verify");
  if (since !== null && since < WAIT_SECONDS) {
    return NextResponse.json(
      { message: fill(apiText(req).waitSeconds, { n: WAIT_SECONDS - since }) },
      { status: 429 },
    );
  }
  const { secret, minutes } = await issueToken(user.id, "verify");
  await sendVerificationCode(user.row.email, user.row.name, secret, minutes, requestLang(req));
  return NextResponse.json({ ok: true });
});
