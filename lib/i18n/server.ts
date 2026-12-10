// Language of an API request: the page it came from (Referer), then the
// visitor's saved choice (lang cookie), else English. Used for error messages
// and for remembering a student's language for their emails.
import { DEFAULT_LOCALE, isLocale, splitLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function requestLang(req: Request): Locale {
  const referer = req.headers.get("referer");
  if (referer) {
    try {
      const { pathname } = new URL(referer);
      if (!pathname.startsWith("/admin")) return splitLocale(pathname).lang;
    } catch {
      /* ignore a malformed header */
    }
  }
  const cookie = req.headers.get("cookie")?.match(/(?:^|;\s*)lang=([a-z]{2})/)?.[1];
  return isLocale(cookie) ? cookie : DEFAULT_LOCALE;
}

/** Translated API messages for this request. */
export const apiText = (req: Request) => getDictionary(requestLang(req)).api;

export const asLocale = (v: unknown): Locale => (isLocale(v) ? v : DEFAULT_LOCALE);

type Api = ReturnType<typeof apiText>;

/** A translated message for the first problem zod found in a request body. */
export function invalid(m: Api, issues: { path: PropertyKey[] }[]) {
  const field = String(issues[0]?.path?.[0] ?? "");
  if (field === "name") return m.nameInvalid;
  if (field === "email") return m.emailInvalid;
  if (field === "password" || field === "newPassword") return m.passwordShort;
  if (field === "code") return m.codeFormat;
  return m.invalidInput;
}
