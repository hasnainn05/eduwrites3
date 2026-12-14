"use client";

import { track } from "@/lib/metaPixel";
import { useEffect, useState } from "react";
import { ArrowRight, MailCheck } from "lucide-react";
import type { TUser } from "@/context/UserContext";
import { inputClass } from "@/components/auth/AuthShell";
import { useI18n } from "@/components/i18n/I18n";
import { fill } from "@/lib/i18n/format";

/**
 * Enter the 6-digit code we emailed. Used after signing up, after logging in
 * to an unverified account, and before paying for an order.
 */
export default function VerifyEmailForm({
  email,
  sendOnOpen = false,
  onVerified,
  submitLabel,
}: {
  email: string;
  /** Email a fresh code when the form opens (e.g. after logging in later). */
  sendOnOpen?: boolean;
  onVerified: (user: TUser) => void;
  submitLabel?: string;
}) {
  const { t } = useI18n();
  const a = t.auth;
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(sendOnOpen ? 0 : 60);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const resend = async () => {
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/auth/resend-code", { method: "POST", credentials: "include" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || a.codeSendFailed);
        return;
      }
      setNotice(fill(a.codeResent, { email }));
      setCooldown(60);
    } catch {
      setError(a.codeSendFailed);
    }
  };

  useEffect(() => {
    if (sendOnOpen) resend();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || a.codeWrong);
        if (data?.expired) setCode("");
        return;
      }
      track("CompleteRegistration");
      onVerified(data.user);
    } catch {
      setError(t.common.tryAgain);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex items-start gap-3 rounded-md border border-border bg-secondary/60 px-4 py-3 text-sm text-ink">
        <MailCheck size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden />
        <p>
          {a.codeSentBefore} <span className="font-semibold break-all">{email}</span>. {a.codeSentAfter}
        </p>
      </div>

      {error && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {notice && !error && (
        <p
          role="status"
          className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {notice}
        </p>
      )}

      <div>
        <label htmlFor="verify-code" className="sr-only">
          {a.codeLabel}
        </label>
        <input
          id="verify-code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          placeholder="000000"
          required
          autoFocus
          className={`${inputClass} text-center font-mono text-2xl tracking-[0.5em]`}
        />
      </div>

      <button
        type="submit"
        disabled={busy || code.length !== 6}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
      >
        {busy ? a.checking : (submitLabel ?? a.verifyEmail)}
        {!busy && <ArrowRight size={16} aria-hidden />}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        {a.didntGet}{" "}
        {cooldown > 0 ? (
          <span>{fill(a.resendIn, { n: cooldown })}</span>
        ) : (
          <button type="button" onClick={resend} className="font-semibold text-ink underline underline-offset-4">
            {a.resend}
          </button>
        )}
      </p>
    </form>
  );
}
