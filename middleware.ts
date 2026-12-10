import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/config";

/**
 * Website pages live under app/[lang]. English has no prefix in the address,
 * so "/about" is served from "/en/about" behind the scenes, while "/fr/about"
 * is served as is. "/en/…" redirects to the address without the prefix.
 */
// Paths that are not website pages: APIs, the admin panel, Next.js
// internals and files (anything with a dot, like sitemap.xml).
const NOT_A_PAGE = /^\/(api|admin|_next|cdn-cgi)(\/|$)|\.[^/]+$/;

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // One address for search engines: www.eduwrites.com → eduwrites.com.
  const host = req.headers.get("host") ?? "";
  if (host.startsWith("www.")) {
    return NextResponse.redirect(`https://${host.slice(4)}${pathname}${search}`, 301);
  }
  if (NOT_A_PAGE.test(pathname)) return NextResponse.next();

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
  // Everything except Next.js internals; other non-page paths only get the
  // www redirect (see NOT_A_PAGE).
  matcher: ["/((?!_next/static|_next/image).*)"],
};
