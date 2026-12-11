import { NextResponse } from "next/server";
import { MailError, type Audience } from "@/lib/mail";

/** A MailError as a JSON response (other errors go to handle()). */
export function mailError(err: unknown) {
  if (err instanceof MailError)
    return NextResponse.json({ message: err.message, retryAfter: err.retryAfter }, { status: err.status });
  throw err;
}

export function cleanAudience(a: Partial<Audience> | undefined): Audience {
  const kind = a?.kind === "students" || a?.kind === "both" || a?.kind === "list" ? a.kind : "leads";
  return {
    kind,
    statuses: Array.isArray(a?.statuses) ? a!.statuses.map(String).slice(0, 10) : [],
    campaign: a?.campaign ? String(a.campaign).slice(0, 200) : "",
    emails: a?.emails ? String(a.emails).slice(0, 200_000) : "",
  };
}
