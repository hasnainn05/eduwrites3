import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { signupSchema } from "@/validators/auth";
import { createUser, findUserByEmail } from "@/lib/users";
import { handle, sessionResponse } from "@/lib/auth";
import { issueToken } from "@/lib/authTokens";
import { apiText, invalid, requestLang } from "@/lib/i18n/server";
import { sendVerificationCode } from "@/lib/email";

/**
 * Create an account and sign in. The account starts unverified: we email a
 * 6-digit code, and orders can only be placed once it's entered.
 */
export const POST = handle(async (req: Request) => {
  const m = apiText(req);
  const lang = requestLang(req);
  const parsed = signupSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: invalid(m, parsed.error.issues) }, { status: 400 });
  }
  const { name, email, password } = parsed.data;

  if (await findUserByEmail(email)) {
    return NextResponse.json(
      { message: m.emailTaken },
      { status: 409 },
    );
  }

  const user = await createUser({ name, email, passwordHash: await bcrypt.hash(password, 10), locale: lang });
  const { secret, minutes } = await issueToken(user.id, "verify");
  let emailSent = true;
  try {
    await sendVerificationCode(user.email, user.name, secret, minutes, lang);
  } catch {
    emailSent = false; // the account exists; they can ask for a new code
  }
  return sessionResponse(user, { needsVerification: true, emailSent }, 201);
});
