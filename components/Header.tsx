"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ChevronDown, LogOut, ChevronRight, Menu, User, X } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { useUserContext } from "@/context/useUserContext";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { useI18n } from "@/components/i18n/I18n";
import { LanguageList, LanguageMenu } from "@/components/LanguageSwitcher";
import { splitLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import NotificationBell from "@/components/notifications/NotificationBell";
import { clearNotifications } from "@/components/notifications/store";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname() || "/";
  const { t, href } = useI18n();
  const path = splitLocale(pathname).path;
  const navLinks = [
    // Home-page anchors: in the desktop bar only on wide screens, so longer
    // languages (German, Portuguese) fit on one line at laptop widths.
    { label: t.nav.howItWorks, href: href("/") + "#how-it-works", wide: true },
    { label: t.nav.reviews, href: href("/") + "#reviews", wide: true },
    { label: t.footer.pricing, href: href("/pricing") },
    { label: t.nav.blog, href: href("/blog") },
    { label: t.nav.about, href: href("/about") },
    { label: t.nav.contact, href: href("/contact") },
  ];
  // Log in from a page (e.g. the order form) and come back to it afterwards.
  const loginHref = !["/", "/login", "/signup", "/forgot-password", "/reset-password"].includes(path)
    ? `${href("/login")}?next=${encodeURIComponent(pathname)}`
    : href("/login");
  const { user, setUser } = useUserContext();

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname]);

  // Close the account menu when clicking outside it
  useEffect(() => {
    if (!userMenuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [userMenuOpen]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLogout = async () => {
    try {
      setLoading(true);
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      clearNotifications();
      router.replace(href("/login"));
    } catch {
      toast.error(t.common.tryAgain);
    } finally {
      setLoading(false);
      setUserMenuOpen(false);
      setMenuOpen(false);
    }
  };

  const isLoggedIn = Boolean(user?._id);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center gap-6 rounded-2xl bg-white px-4 shadow-[0_10px_30px_-8px_rgba(20,10,60,0.3)] ring-1 ring-black/[0.03] sm:px-6 lg:px-7">
        {/* Logo */}
        <Link href={href("/")} className="flex shrink-0 items-center gap-2 sm:gap-2.5" aria-label={t.nav.homeAria}>
          <Image src="/logo.webp" alt="" width={34} height={34} priority className="h-7 w-7 sm:h-[34px] sm:w-[34px]" />
          <span className="font-serif text-lg font-semibold tracking-tight text-ink sm:text-xl">EduWrites</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={t.nav.main} className="hidden flex-1 items-center gap-1 whitespace-nowrap lg:flex">
          <div className="group relative flex h-16 items-center">
            <button
              type="button"
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-ink group-focus-within:text-ink group-hover:text-ink"
              aria-haspopup="true"
            >
              {t.nav.services}
              <ChevronDown
                size={14}
                aria-hidden
                className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
              />
            </button>
            <div className="invisible absolute left-0 top-full z-50 translate-y-1 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="w-[480px] whitespace-normal rounded-lg border border-border bg-white p-4 shadow-[0_18px_40px_-12px_rgba(19,37,74,0.25)]">
                <ul className="grid grid-cols-2 gap-0.5">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={href(`/services/${service.slug}`)}
                        className={`block rounded px-3 py-2 text-sm transition-colors hover:bg-secondary hover:text-ink ${
                          path === `/services/${service.slug}` ? "font-semibold text-ink" : "text-foreground/80"
                        }`}
                      >
                        {t.services[service.slug].name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={href("/order?type=editing")}
                  className="mt-3 flex items-center justify-between rounded-md bg-secondary px-3 py-2.5 text-sm font-semibold text-ink hover:bg-gold-soft"
                >
                  {t.nav.editingAny}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-ink",
                link.wide && "hidden xl:block",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block">
            <LanguageMenu />
          </div>
          {isLoggedIn && <NotificationBell />}
          {isLoggedIn ? (
            <div className="relative hidden sm:block" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-secondary"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">
                  {(user?.name || "U").charAt(0).toUpperCase()}
                </span>
                <span className="hidden max-w-[120px] truncate xl:inline">{user?.name}</span>
                <ChevronDown size={14} aria-hidden />
              </button>
              {userMenuOpen && (
                <div
                  role="menu"
                  className="ew-pop absolute right-0 mt-2 w-52 overflow-hidden rounded-lg border border-border bg-white py-1 shadow-lg"
                >
                  <Link
                    href={href("/profile")}
                    role="menuitem"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-secondary"
                  >
                    <User size={15} aria-hidden /> {t.nav.myProfile}
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 border-t border-border px-4 py-2.5 text-left text-sm text-destructive hover:bg-red-50"
                  >
                    <LogOut size={15} aria-hidden />
                    {loading ? t.nav.signingOut : t.nav.signOut}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href={loginHref}
              className="hidden rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-secondary sm:inline-flex"
            >
              {t.nav.logIn}
            </Link>
          )}
          <Link
            href={href("/order")}
            className="hidden whitespace-nowrap rounded-xl bg-[#4c1d95] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5b21b6] sm:inline-flex"
          >
            {t.nav.orderNow}
          </Link>
          <Link
            href={href("/order")}
            className="inline-flex whitespace-nowrap rounded-lg bg-[#4c1d95] px-3 py-1.5 text-[13px] font-semibold text-white hover:bg-[#5b21b6] sm:hidden"
          >
            {t.nav.orderNow}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="rounded-md p-1.5 text-ink hover:bg-secondary sm:p-2 lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="ew-slide-down mx-auto mt-2 h-[calc(100dvh-6rem)] max-w-[1240px] overflow-y-auto rounded-2xl bg-white shadow-[0_10px_30px_-8px_rgba(20,10,60,0.3)] lg:hidden"
        >
          <nav aria-label={t.nav.mobile} className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <details className="group border-b border-border py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                {t.nav.services}
                <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
              </summary>
              <ul className="grid gap-x-6 pb-3 pt-1 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={href(`/services/${service.slug}`)}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-sm text-foreground/80"
                    >
                      {t.services[service.slug].name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={href("/order?type=editing")}
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-sm font-semibold text-ink"
                  >
                    {t.nav.editing}
                  </Link>
                </li>
              </ul>
            </details>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-border py-4 text-base font-medium text-ink"
              >
                {link.label}
                <ChevronRight size={18} aria-hidden className="text-muted-foreground" />
              </Link>
            ))}

            <div className="mt-6 grid gap-3">
              <Link
                href={href("/order")}
                onClick={() => setMenuOpen(false)}
                className="rounded-md bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] px-4 py-3 text-center text-sm font-semibold text-white hover:brightness-110"
              >
                {t.nav.orderNow}
              </Link>
              {isLoggedIn ? (
                <>
                  <Link
                    href={href("/profile")}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md border border-ink px-4 py-3 text-center text-sm font-semibold text-ink"
                  >
                    {t.nav.myProfile}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-md px-4 py-3 text-sm font-semibold text-destructive"
                  >
                    {loading ? t.nav.signingOut : t.nav.signOut}
                  </button>
                </>
              ) : (
                <Link
                  href={loginHref}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md border border-ink px-4 py-3 text-center text-sm font-semibold text-ink"
                >
                  {t.nav.logIn}
                </Link>
              )}
            </div>

            <div className="mt-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">{t.nav.language}</p>
              <LanguageList />
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              info@eduwrites.com · WhatsApp {WHATSAPP_DISPLAY}
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
