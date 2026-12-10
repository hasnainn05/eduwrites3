import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { loginSchema } from "@/validators/auth";
import { applySuperAdmin, findUserByEmail } from "@/lib/users";
import { handle, sessionResponse } from "@/lib/auth";

// Compared against when the email has no account, so both cases take the
// same time and don't reveal which emails are registered.
const DUMMY_HASH = "$2b$10$W1u.lXEK9nfeg2g2n1Ha1.yuFLGjxs7DcxyrNv5hudHPt6iCYsEB2";

export const POST = handle(async (req: Request) => {
  const parsed = loginSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }
  const { email, password } = parsed.data;
  const user = await findUserByEmail(email);
  const ok = await bcrypt.compare(password, user?.password_hash ?? DUMMY_HASH);

  if (!user || !ok) {
    if (user && !user.password_hash && user.provider === "google") {
      return NextResponse.json(
        {
          message:
            "This account uses Google sign-in. Continue with Google, or use “Forgot password” to set a password.",
        },
        { status: 401 },
      );
    }
    return NextResponse.json({ message: "Incorrect email or password." }, { status: 401 });
  }

  const fresh = await applySuperAdmin(user);
  return sessionResponse(fresh, { needsVerification: !fresh.email_verified });
});
