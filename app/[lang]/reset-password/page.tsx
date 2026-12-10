"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useUserContext } from "@/context/useUserContext";
import { useI18n } from "@/components/i18n/I18n";
import AuthShell, { inputClass, labelClass } from "@/components/auth/AuthShell";

export default function ResetPassword() {
  const router = useRouter();
  const { setUser } = useUserContext();
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { t, href } = useI18n();
  const a = t.auth;

  useEffect(() => {
    setToken(new URLSearchParams(window.location.search).get("token") ?? "");
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) return setError(a.passwordShort);
    if (password !== confirm) return setError(a.passwordMismatch);
    setBusy(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || t.common.tryAgain);
        return;
      }
      const role = data.user?.role;
      if (role === "admin" || role === "super_admin") {
        router.push("/admin/dashboard");
      } else {
        setUser(data.user);
        router.push(href("/"));
      }
    } catch {
      setError(t.common.tryAgain);
    } finally {
      setBusy(false);
    }
  };

  const missing = token === "";

  return (
    <AuthShell
      eyebrow={a.accountHelp}
      title={a.resetTitle}
      subtitle={a.resetSubtitle}
      footer={
        <>
          {a.needNewLink}{" "}
          <Link href={href("/forgot-password")} className="font-semibold text-ink underline-offset-4 hover:underline">
            {a.sendAnother}
          </Link>
        </>
      }
    >
      {missing ? (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {a.linkIncomplete}
        </p>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          {error && (
            <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}
          <div>
            <label htmlFor="rp-password" className={labelClass}>
              {t.profile.newPassword}
            </label>
            <div className="relative">
              <input
                id="rp-password"
                type={show ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                aria-label={show ? a.hidePassword : a.showPassword}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-ink"
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">{a.passwordHint}</p>
          </div>
          <div>
            <label htmlFor="rp-confirm" className={labelClass}>
              {t.profile.confirmNewPassword}
            </label>
            <input
              id="rp-confirm"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={busy || token === null}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
          >
            {busy ? t.common.saving : a.saveNewPassword}
            {!busy && <ArrowRight size={16} aria-hidden />}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
