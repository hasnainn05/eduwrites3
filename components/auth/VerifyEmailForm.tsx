"use client";

import { useEffect, useState } from "react";
import { ArrowRight, MailCheck } from "lucide-react";
import type { TUser } from "@/context/UserContext";
import { inputClass } from "@/components/auth/AuthShell";

/**
 * Enter the 6-digit code we emailed. Used after signing up, after logging in
 * to an unverified account, and before paying for an order.
 */
export default function VerifyEmailForm({
  email,
  sendOnOpen = false,
  onVerified,
  submitLabel = "Verify email",
}: {
  email: string;
  /** Email a fresh code when the form opens (e.g. after logging in later). */
  sendOnOpen?: boolean;
  onVerified: (user: TUser) => void;
  submitLabel?: string;
}) {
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
        setError(data?.message || "We couldn't send a new code. Please try again.");
        return;
      }
      setNotice(`We sent a new code to ${email}.`);
      setCooldown(60);
    } catch {
      setError("We couldn't send a new code. Please try again.");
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
        setError(data?.message || "That code didn't work. Please try again.");
        if (data?.expired) setCode("");
        return;
      }
      onVerified(data.user);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex items-start gap-3 rounded-md border border-border bg-secondary/60 px-4 py-3 text-sm text-ink">
        <MailCheck size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden />
        <p>
          We sent a 6-digit code to <span className="font-semibold break-all">{email}</span>. Enter it below to verify
          your email. Check your spam folder if you can&apos;t see it.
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
          Verification code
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
        {busy ? "Checking…" : submitLabel}
        {!busy && <ArrowRight size={16} aria-hidden />}
      </button>

      <p className="text-center text-sm text-muted-foreground">
        Didn&apos;t get it?{" "}
        {cooldown > 0 ? (
          <span>Send a new code in {cooldown}s</span>
        ) : (
          <button type="button" onClick={resend} className="font-semibold text-ink underline underline-offset-4">
            Send a new code
          </button>
        )}
      </p>
    </form>
  );
}
