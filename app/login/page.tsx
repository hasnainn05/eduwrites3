"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import { DEMO_ADMIN, DEMO_BYPASS_AUTH, DEMO_USER } from "@/lib/demoAuth";
import AuthShell, {
  AppleButton,
  GoogleButton,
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

  // Show a message when Apple sign-in sends the visitor back with an error.
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    const messages: Record<string, string> = {
      apple_unavailable: "Sign in with Apple isn't available yet. Please use Google or your email.",
      apple_failed: "We couldn't sign you in with Apple. Please try again.",
      apple_cancelled: "Apple sign-in was cancelled.",
    };
    if (code && messages[code]) setError(messages[code]);
  }, []);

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

      // The JWT is set as an HttpOnly cookie by the API.
      setUser(data?.user);
      if (data?.user?.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push(safeNext() ?? "/");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const signupHref = safeNext() ? `/signup?next=${encodeURIComponent(safeNext()!)}` : "/signup";

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Log in to EduWrites"
      subtitle="Track your orders, see time left on each one and download finished papers."
      footer={
        <>
          New to EduWrites?{" "}
          <Link href={signupHref} className="font-semibold text-ink underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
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

      <div className="space-y-3">
        <GoogleButton onClick={() => (window.location.href = "/api/auth/google")} disabled={isLoading} />
        <AppleButton
          onClick={() => {
            const next = safeNext();
            window.location.href = `/api/auth/apple${next ? `?next=${encodeURIComponent(next)}` : ""}`;
          }}
          disabled={isLoading}
        />
      </div>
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
          Forgot your password?{" "}
          <Link href="/contact" className="font-medium text-ink underline-offset-4 hover:underline">
            Contact support
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
