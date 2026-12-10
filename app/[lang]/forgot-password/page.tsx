"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MailCheck } from "lucide-react";
import { useI18n } from "@/components/i18n/I18n";
import AuthShell, { inputClass, labelClass } from "@/components/auth/AuthShell";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { t, href } = useI18n();
  const a = t.auth;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || t.common.tryAgain);
        return;
      }
      setSentTo(email.trim());
    } catch {
      setError(t.common.tryAgain);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      eyebrow={a.accountHelp}
      title={a.forgotTitle}
      subtitle={a.forgotSubtitle}
      footer={
        <>
          {a.remembered}{" "}
          <Link href={href("/login")} className="font-semibold text-ink underline-offset-4 hover:underline">
            {a.backToLogin}
          </Link>
        </>
      }
    >
      {sentTo ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
            <MailCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
            <p>
              {a.resetSentBefore} <span className="font-semibold break-all">{sentTo}</span>{a.resetSentAfter}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSentTo(null)}
            className="text-sm font-medium text-ink underline underline-offset-4"
          >
            {a.differentEmail}
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          {error && (
            <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}
          <div>
            <label htmlFor="fp-email" className={labelClass}>
              {a.email}
            </label>
            <input
              id="fp-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={a.emailPlaceholder}
              required
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
          >
            {busy ? a.sending : a.sendResetLink}
            {!busy && <ArrowRight size={16} aria-hidden />}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
