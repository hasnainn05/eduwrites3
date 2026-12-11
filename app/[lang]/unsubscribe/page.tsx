"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useI18n } from "@/components/i18n/I18n";

/** Unsubscribe from EduWrites news and offers (the link in campaign emails). */
export default function Unsubscribe() {
  const { t } = useI18n();
  const u = t.unsubscribe;
  const [params, setParams] = useState<{ e: string; t: string } | null>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"loading" | "ask" | "done" | "invalid">("loading");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = { e: q.get("e") ?? "", t: q.get("t") ?? "" };
    setParams(p);
    if (!p.e || !p.t) return setState("invalid");
    fetch(`/api/unsubscribe?${new URLSearchParams(p)}`)
      .then((r) => r.json())
      .then((d: { email?: string; unsubscribed?: boolean }) => {
        if (!d.email) return setState("invalid");
        setEmail(d.email);
        setState(d.unsubscribed ? "done" : "ask");
      })
      .catch(() => setState("invalid"));
  }, []);

  const confirm = async () => {
    if (!params) return;
    setBusy(true);
    const r = await fetch(`/api/unsubscribe?${new URLSearchParams(params)}`, { method: "POST" }).catch(() => null);
    setBusy(false);
    setState(r?.ok ? "done" : "invalid");
  };

  const fill = (s: string) => s.replace("{email}", email);

  return (
    <section className="flex min-h-[calc(100dvh-4rem)] items-start justify-center bg-secondary/40 px-4 py-16 sm:py-24">
      <div className="w-full max-w-md rounded-xl border border-border bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-5 font-serif text-2xl font-medium text-ink">{state === "done" ? u.doneTitle : u.title}</h1>
      {state === "loading" && <p className="text-sm text-muted-foreground">…</p>}
      {state === "invalid" && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {u.invalid}
        </p>
      )}
      {state === "ask" && (
        <div className="space-y-5">
          <p className="text-[15px] text-ink">{fill(u.intro)}</p>
          <button
            onClick={confirm}
            disabled={busy}
            className="w-full rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {u.button}
          </button>
        </div>
      )}
      {state === "done" && (
        <p className="flex gap-2 text-[15px] text-ink">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-600" />
          {fill(u.done)}
        </p>
      )}
      </div>
    </section>
  );
}
