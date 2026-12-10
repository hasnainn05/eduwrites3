"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import AuthShell, {
  GoogleButton,
  googleHref,
  OrDivider,
  inputClass,
  labelClass,
  safeNext,
} from "@/components/auth/AuthShell";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { setUser } = useUserContext();
  const [verifyFor, setVerifyFor] = useState<string | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          password: form.password,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.errors?.[0]?.message || data?.message || "Signup failed");
        return;
      }

      setUser(data?.user);
      setVerifyFor(data?.user?.email ?? form.email);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const loginHref = safeNext() ? `/login?next=${encodeURIComponent(safeNext()!)}` : "/login";

  return (
    <AuthShell
      eyebrow={verifyFor ? "One more step" : "Create your account"}
      title={verifyFor ? "Verify your email" : "Join EduWrites"}
      subtitle={
        verifyFor
          ? "Confirm it's your email address to finish creating your account."
          : "One account for all your orders, deadlines and finished files."
      }
      footer={
        <>
          Already have an account?{" "}
          <Link href={loginHref} className="font-semibold text-ink underline-offset-4 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      {verifyFor ? (
        <VerifyEmailForm
          email={verifyFor}
          submitLabel="Verify & continue"
          onVerified={(u) => {
            if (u?.role === "admin" || u?.role === "super_admin") {
              setUser(null);
              router.push("/admin/dashboard");
              return;
            }
            setUser(u);
            router.push(safeNext() ?? "/");
          }}
        />
      ) : (
        <>
          <GoogleButton onClick={() => (window.location.href = googleHref(safeNext()))} disabled={isLoading} />
          <OrDivider />

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="su-name" className={labelClass}>
                Full name
              </label>
              <input
                id="su-name"
                name="fullName"
                autoComplete="name"
                value={form.fullName}
                onChange={onChange}
                required
                minLength={2}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="su-email" className={labelClass}>
                Email
              </label>
              <input
                id="su-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@university.edu"
                required
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="su-password" className={labelClass}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="su-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={onChange}
                    required
                    minLength={6}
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
              <div>
                <label htmlFor="su-confirm" className={labelClass}>
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    id="su-confirm"
                    name="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={onChange}
                    required
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-ink"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>
            <p className="-mt-3 text-xs text-muted-foreground">At least 6 characters.</p>

            <p className="text-sm text-muted-foreground">
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="font-medium text-ink underline underline-offset-4">
                terms of service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-medium text-ink underline underline-offset-4">
                privacy policy
              </Link>
              .
            </p>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
            >
              {isLoading ? "Creating account…" : "Create account"}
              {!isLoading && <ArrowRight size={16} aria-hidden />}
            </button>
          </form>
        </>
      )}
    </AuthShell>
  );
}
