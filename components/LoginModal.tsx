"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, X } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import { DEMO_BYPASS_AUTH, DEMO_USER } from "@/lib/demoAuth";
import { GoogleButton, OrDivider, googleHref, inputClass, labelClass } from "@/components/auth/AuthShell";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";

/**
 * A log-in dialog shown inline when a signed-out visitor tries to pay for an
 * order. Email/password logs in without leaving the page; Google redirects and
 * returns here (the order draft is kept in sessionStorage). `onSuccess` runs
 * once the visitor is signed in.
 */
export default function LoginModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { user, setUser } = useUserContext();
  // Signed in but the email isn't confirmed yet: ask for the code instead.
  const needsCode = Boolean(user?.email && user.emailVerified === false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Close on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // TEMPORARY DEMO MODE: sign in without checking the password.
    if (DEMO_BYPASS_AUTH) {
      setUser(DEMO_USER);
      onSuccess();
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.errors?.[0]?.message || data?.message || "Login failed");
        return;
      }
      const role = data?.user?.role;
      if (role === "admin" || role === "super_admin") {
        setError("This is an admin account. Admin accounts can't place orders; log in with a student account.");
        return;
      }
      setUser(data?.user);
      // An unverified account stays in the dialog to enter its code.
      if (!data?.needsVerification) onSuccess();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div
        className="ew-backdrop absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div className="ew-modal relative z-10 w-full max-w-md rounded-xl border border-border bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-ink"
        >
          <X size={18} />
        </button>

        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Almost there</p>
        <h2 id="login-modal-title" className="mt-2 font-serif text-2xl font-medium text-ink">
          {needsCode ? "Verify your email to continue" : "Log in to pay for your order"}
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {needsCode
            ? "Your order details are saved. Confirm your email, then we'll continue to payment."
            : "Your order details are saved — log in to continue to payment."}
        </p>

        {needsCode && user ? (
          <div className="mt-6">
            <VerifyEmailForm
              email={user.email}
              sendOnOpen
              submitLabel="Verify & continue"
              onVerified={(u) => {
                setUser(u);
                onSuccess();
              }}
            />
          </div>
        ) : (
        <div className="mt-6">
          <GoogleButton
            onClick={() => (window.location.href = googleHref("/order"))}
            disabled={isLoading}
          />
          <OrDivider />

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="login-modal-email" className={labelClass}>
                Email
              </label>
              <input
                id="login-modal-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="login-modal-password" className={labelClass}>
                Password
              </label>
              <div className="relative">
                <input
                  id="login-modal-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-ink"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
            >
              {isLoading ? "Logging in…" : "Log in & continue"}
              {!isLoading && <ArrowRight size={16} aria-hidden />}
            </button>

            <p className="text-center text-sm">
              <a
                href="/forgot-password"
                target="_blank"
                rel="noopener"
                className="font-medium text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
              >
                Forgot your password?
              </a>
            </p>
          </form>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            New to EduWrites?{" "}
            <Link
              href="/signup?next=/order"
              className="font-semibold text-ink underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </div>
        )}
      </div>
    </div>
  );
}
