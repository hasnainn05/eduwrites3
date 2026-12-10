import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/config";

/**
 * Website pages live under app/[lang]. English has no prefix in the address,
 * so "/about" is served from "/en/about" behind the scenes, while "/fr/about"
 * is served as is. "/en/…" redirects to the address without the prefix.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1];

  if (first === DEFAULT_LOCALE) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (isLocale(first)) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except the admin panel, APIs, Next.js internals and files.
  matcher: ["/((?!api|admin|_next|cdn-cgi|.*\\..*).*)"],
};
