"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import { useI18n } from "@/components/i18n/I18n";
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
  const { t, href } = useI18n();
  const a = t.auth;

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) return setError(a.passwordShort);
    if (form.password !== form.confirmPassword) return setError(a.passwordMismatch);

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
        setError(data?.message || a.signupFailed);
        return;
      }

      setUser(data?.user);
      setVerifyFor(data?.user?.email ?? form.email);
    } catch {
      setError(t.common.tryAgain);
    } finally {
      setIsLoading(false);
    }
  };

  const loginHref = safeNext() ? `${href("/login")}?next=${encodeURIComponent(safeNext()!)}` : href("/login");

  return (
    <AuthShell
      eyebrow={verifyFor ? a.oneMoreStep : a.signupEyebrow}
      title={verifyFor ? a.verifyTitle : a.signupTitle}
      subtitle={verifyFor ? a.verifySignupSubtitle : a.signupSubtitle}
      footer={
        <>
          {a.haveAccount}{" "}
          <Link href={loginHref} className="font-semibold text-ink underline-offset-4 hover:underline">
            {a.logIn}
          </Link>
        </>
      }
    >
      {verifyFor ? (
        <VerifyEmailForm
          email={verifyFor}
          submitLabel={a.verifyContinue}
          onVerified={(u) => {
            if (u?.role === "admin" || u?.role === "super_admin") {
              setUser(null);
              router.push("/admin/dashboard");
              return;
            }
            setUser(u);
            router.push(safeNext() ?? href("/"));
          }}
        />
      ) : (
        <>
          <GoogleButton onClick={() => (window.location.href = googleHref(safeNext() ?? href("/")))} disabled={isLoading} />
          <OrDivider />

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="su-name" className={labelClass}>
                {a.fullName}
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
                {a.email}
              </label>
              <input
                id="su-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={onChange}
                placeholder={a.emailPlaceholder}
                required
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="su-password" className={labelClass}>
                  {a.password}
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
                    aria-label={showPassword ? a.hidePassword : a.showPassword}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-ink"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div>
                <label htmlFor="su-confirm" className={labelClass}>
                  {a.confirmPassword}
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
                    aria-label={showConfirm ? a.hidePassword : a.showPassword}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-ink"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>
            <p className="-mt-3 text-xs text-muted-foreground">{a.passwordHint}</p>

            <p className="text-sm text-muted-foreground">
              {a.agreeBefore}{" "}
              <Link href={href("/terms")} className="font-medium text-ink underline underline-offset-4">
                {a.agreeTerms}
              </Link>{" "}
              {a.agreeAnd}{" "}
              <Link href={href("/privacy")} className="font-medium text-ink underline underline-offset-4">
                {a.agreePrivacy}
              </Link>
              .
            </p>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
            >
              {isLoading ? a.creatingAccount : a.createAccountButton}
              {!isLoading && <ArrowRight size={16} aria-hidden />}
            </button>
          </form>
        </>
      )}
    </AuthShell>
  );
}
