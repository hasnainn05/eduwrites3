"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  ChevronRight,
  Menu,
  User,
  X,
} from "lucide-react";
import { SERVICES } from "@/lib/services";
import { useUserContext } from "@/context/useUserContext";

const navLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Reviews", href: "/#reviews" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  // Log in from a page (e.g. the order form) and come back to it afterwards.
  const loginHref =
    pathname && !["/", "/login", "/signup", "/forgot-password", "/reset-password"].includes(pathname)
      ? `/login?next=${encodeURIComponent(pathname)}`
      : "/login";
  const { user, setUser } = useUserContext();

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await axios("/api/auth/me");
        setUser(res.data?.user);
      } catch {
        setUser(null);
      }
    };
    fetchMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      router.replace("/login");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message);
    } finally {
      setLoading(false);
      setUserMenuOpen(false);
      setMenuOpen(false);
    }
  };

  const isLoggedIn = Boolean(user?._id);
  const isAdmin = user?.role === "admin" || user?.role === "super_admin";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="EduWrites home">
          <Image
            src="/logo.webp"
            alt=""
            width={34}
            height={34}
            priority
            className="h-[34px] w-[34px]"
          />
          <span className="font-serif text-xl font-semibold tracking-tight text-ink">
            EduWrites
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex">
          <div className="group relative flex h-16 items-center">
            <button
              type="button"
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-ink group-focus-within:text-ink group-hover:text-ink"
              aria-haspopup="true"
            >
              Services
              <ChevronDown size={14} aria-hidden className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full z-50 translate-y-1 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="w-[480px] rounded-lg border border-border bg-white p-4 shadow-[0_18px_40px_-12px_rgba(19,37,74,0.25)]">
                <ul className="grid grid-cols-2 gap-0.5">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className={`block rounded px-3 py-2 text-sm transition-colors hover:bg-secondary hover:text-ink ${
                          pathname === `/services/${service.slug}` ? "font-semibold text-ink" : "text-foreground/80"
                        }`}
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/order?type=editing"
                  className="mt-3 flex items-center justify-between rounded-md bg-secondary px-3 py-2.5 text-sm font-semibold text-ink hover:bg-gold-soft"
                >
                  Editing &amp; proofreading for any paper
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-2">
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
                <span className="hidden max-w-[120px] truncate xl:inline">
                  {user?.name}
                </span>
                <ChevronDown size={14} aria-hidden />
              </button>
              {userMenuOpen && (
                <div
                  role="menu"
                  className="ew-pop absolute right-0 mt-2 w-52 overflow-hidden rounded-lg border border-border bg-white py-1 shadow-lg"
                >
                  <Link
                    href="/profile"
                    role="menuitem"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-secondary"
                  >
                    <User size={15} aria-hidden /> My profile
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin/dashboard"
                      role="menuitem"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-secondary"
                    >
                      <LayoutDashboard size={15} aria-hidden /> Admin dashboard
                    </Link>
                  )}
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 border-t border-border px-4 py-2.5 text-left text-sm text-destructive hover:bg-red-50"
                  >
                    <LogOut size={15} aria-hidden />
                    {loading ? "Signing out…" : "Sign out"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href={loginHref}
              className="hidden rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-secondary sm:inline-flex"
            >
              Log in
            </Link>
          )}
          <Link
            href="/order"
            className="hidden rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-soft sm:inline-flex"
          >
            Order now
          </Link>
          <Link
            href="/order"
            className="inline-flex rounded-md bg-[#ff6d1b] px-3 py-2 text-sm font-semibold text-white hover:bg-[#f05f0e] sm:hidden"
          >
            Order now
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="rounded-md p-2 text-ink hover:bg-secondary lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="ew-slide-down h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <details className="group border-b border-border py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-base font-medium text-ink [&::-webkit-details-marker]:hidden">
                Services
                <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
              </summary>
              <ul className="grid gap-x-6 pb-3 pt-1 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-sm text-foreground/80"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/order?type=editing"
                    onClick={() => setMenuOpen(false)}
                    className="block py-2 text-sm font-semibold text-ink"
                  >
                    Editing &amp; proofreading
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
                href="/order"
                onClick={() => setMenuOpen(false)}
                className="rounded-md bg-[#ff6d1b] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#f05f0e]"
              >
                Order now
              </Link>
              {isLoggedIn ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md border border-ink px-4 py-3 text-center text-sm font-semibold text-ink"
                  >
                    My profile
                  </Link>
                  {isAdmin && (
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-md border border-border px-4 py-3 text-center text-sm font-semibold text-ink"
                    >
                      Admin dashboard
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-md px-4 py-3 text-sm font-semibold text-destructive"
                  >
                    {loading ? "Signing out…" : "Sign out"}
                  </button>
                </>
              ) : (
                <Link
                  href={loginHref}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md border border-ink px-4 py-3 text-center text-sm font-semibold text-ink"
                >
                  Log in
                </Link>
              )}
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              info@eduwrites.com · WhatsApp +44 7490 324140
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
