"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import { useI18n } from "@/components/i18n/I18n";

/**
 * Change (or, for Google-only accounts, set) the password. Other devices are
 * signed out; this one stays signed in.
 */
export default function ChangePasswordForm({
  hasPassword = true,
  onDone,
}: {
  hasPassword?: boolean;
  onDone?: () => void;
}) {
  const { t } = useI18n();
  const p = t.profile;
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const input =
    "w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm text-foreground focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/15";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (next.length < 6) return setError(t.auth.passwordShort);
    if (next !== confirm) return setError(t.auth.passwordMismatch);
    setBusy(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: current, newPassword: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || t.common.tryAgain);
        return;
      }
      setCurrent("");
      setNext("");
      setConfirm("");
      toast.success(hasPassword ? p.passwordChanged : p.passwordSet);
      onDone?.();
    } catch {
      setError(t.common.tryAgain);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      {error && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      {hasPassword && (
        <div>
          <label htmlFor="cp-current" className="mb-1 block text-xs font-medium text-ink">
            {p.currentPassword}
          </label>
          <input
            id="cp-current"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            required
            className={input}
          />
        </div>
      )}
      <div>
        <label htmlFor="cp-new" className="mb-1 block text-xs font-medium text-ink">
          {p.newPassword}
        </label>
        <div className="relative">
          <input
            id="cp-new"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            required
            minLength={6}
            className={`${input} pr-10`}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? t.auth.hidePassword : t.auth.showPassword}
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded p-2 text-muted-foreground hover:text-ink"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>
      <div>
        <label htmlFor="cp-confirm" className="mb-1 block text-xs font-medium text-ink">
          {p.confirmNewPassword}
        </label>
        <input
          id="cp-confirm"
          type={show ? "text" : "password"}
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
          className={input}
        />
      </div>
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft disabled:opacity-60"
      >
        {busy ? t.common.saving : hasPassword ? p.changePassword : p.setPassword}
      </button>
    </form>
  );
}
