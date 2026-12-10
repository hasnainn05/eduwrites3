"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import { DEMO_ADMIN, DEMO_BYPASS_AUTH, DEMO_USER } from "@/lib/demoAuth";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import type { TUser } from "@/context/UserContext";
import AuthShell, {
  GoogleButton,
  googleHref,
  OrDivider,
  inputClass,
  labelClass,
  safeNext,
} from "@/components/auth/AuthShell";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { setUser } = useUserContext();
  const [verifyFor, setVerifyFor] = useState<string | null>(null);

  // Errors sent back from "Continue with Google".
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (code === "google") setError("Google sign-in didn't complete. Please try again.");
    if (code === "google_unavailable") setError("Google sign-in isn't available yet. Please use your email and password.");
  }, []);

  const goOn = (u: TUser) => {
    const next = safeNext();
    if (next) router.push(next);
    else if (u?.role === "admin" || u?.role === "super_admin") router.push("/admin/dashboard");
    else router.push("/profile");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // TEMPORARY DEMO MODE: open the profile without checking the password.
    if (DEMO_BYPASS_AUTH) {
      setUser(DEMO_USER);
      router.push(safeNext() ?? "/profile");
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

      // The session is set as an HttpOnly cookie by the API. Admins get a
      // separate admin session and go straight to the admin panel; the
      // student site stays logged out.
      const role = data?.user?.role;
      if (role === "admin" || role === "super_admin") {
        router.push("/admin/dashboard");
        return;
      }
      setUser(data?.user);
      if (data?.needsVerification) {
        setVerifyFor(data.user.email);
        return;
      }
      goOn(data?.user);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const signupHref = safeNext() ? `/signup?next=${encodeURIComponent(safeNext()!)}` : "/signup";

  return (
    <AuthShell
      eyebrow={verifyFor ? "One more step" : "Welcome back"}
      title={verifyFor ? "Verify your email" : "Log in to EduWrites"}
      subtitle={
        verifyFor
          ? "Confirm it's your email address to finish logging in."
          : "Track your orders, see time left on each one and download finished papers."
      }
      footer={
        <>
          New to EduWrites?{" "}
          <Link href={signupHref} className="font-semibold text-ink underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      {verifyFor ? (
        <VerifyEmailForm
          email={verifyFor}
          sendOnOpen
          onVerified={(u) => {
            const admin = u?.role === "admin" || u?.role === "super_admin";
            setUser(admin ? null : u);
            goOn(u);
          }}
        />
      ) : (
      <>
      {DEMO_BYPASS_AUTH && (
        <button
          type="button"
          onClick={() => {
            setUser(DEMO_ADMIN);
            router.push("/admin/dashboard");
          }}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-gold bg-gold-soft px-4 py-3 text-sm font-semibold text-ink hover:bg-gold-soft/70"
        >
          Open admin panel (demo, no password)
          <ArrowRight size={15} aria-hidden />
        </button>
      )}

      <GoogleButton onClick={() => (window.location.href = googleHref(safeNext()))} disabled={isLoading} />
      <OrDivider />

      <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
        {error && (
          <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="login-email" className={labelClass}>Email</label>
          <input
            id="login-email"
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
          <label htmlFor="login-password" className={labelClass}>Password</label>
          <div className="relative">
            <input
              id="login-password"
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
          className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
        >
          {isLoading ? "Logging in…" : "Log in"}
          {!isLoading && <ArrowRight size={16} aria-hidden />}
        </button>

        <p className="text-center text-sm text-muted-foreground">
          <Link href="/forgot-password" className="font-medium text-ink underline-offset-4 hover:underline">
            Forgot your password?
          </Link>
        </p>
      </form>
      </>
      )}
    </AuthShell>
  );
}
