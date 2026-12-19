"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import type { TUser } from "@/context/UserContext";
import { useI18n } from "@/components/i18n/I18n";
import AuthShell, {
  SocialButtons,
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
  const { t, href } = useI18n();
  const a = t.auth;

  // Errors sent back from "Continue with Google" / "Continue with Facebook".
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (code === "google") setError(a.googleFailed);
    if (code === "google_unavailable") setError(a.googleUnavailable);
    if (code === "facebook" || code === "facebook_unavailable") setError(a.facebookFailed);
    if (code === "facebook_noemail") setError(a.facebookNoEmail);
  }, [a]);

  const goOn = (u: TUser) => {
    const next = safeNext();
    if (next) router.push(next);
    else if (u?.role === "admin" || u?.role === "super_admin") router.push("/admin/dashboard");
    else router.push(href("/"));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || a.loginFailed);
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
      setError(t.common.tryAgain);
    } finally {
      setIsLoading(false);
    }
  };

  const signupHref = safeNext() ? `${href("/signup")}?next=${encodeURIComponent(safeNext()!)}` : href("/signup");

  return (
    <AuthShell
      eyebrow={verifyFor ? a.oneMoreStep : a.welcomeBack}
      title={verifyFor ? a.verifyTitle : a.loginTitle}
      subtitle={verifyFor ? a.verifyLoginSubtitle : a.loginSubtitle}
      footer={
        <>
          {a.newHere}{" "}
          <Link href={signupHref} className="font-semibold text-ink underline-offset-4 hover:underline">
            {a.createAccount}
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
          <SocialButtons next={safeNext() ?? href("/")} disabled={isLoading} />
          <OrDivider />

          <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
            {error && (
              <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="login-email" className={labelClass}>
                {a.email}
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={a.emailPlaceholder}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="login-password" className={labelClass}>
                {a.password}
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`${inputClass} pe-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? a.hidePassword : a.showPassword}
                  className="absolute end-1.5 top-1/2 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-ink"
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
              {isLoading ? a.loggingIn : a.logIn}
              {!isLoading && <ArrowRight size={16} aria-hidden />}
            </button>

            <p className="text-center text-sm text-muted-foreground">
              <Link href={href("/forgot-password")} className="font-medium text-ink underline-offset-4 hover:underline">
                {a.forgot}
              </Link>
            </p>
          </form>
        </>
      )}
    </AuthShell>
  );
}
