"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { inputClass, labelClass } from "@/components/auth/AuthShell";

const empty = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.errors?.[0]?.message || data?.message || "Your message could not be sent.");
        setStatus("idle");
        return;
      }
      setForm(empty);
      setStatus("sent");
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <CheckCircle2 size={44} className="text-gold" aria-hidden />
        <h3 className="mt-4 font-serif text-2xl font-medium text-ink">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Thanks for getting in touch. We usually reply within a few hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-ink underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelClass}>Name</label>
          <input id="c-name" name="name" autoComplete="name" required minLength={2} value={form.name} onChange={onChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="c-email" className={labelClass}>Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className={labelClass}>Subject</label>
        <input id="c-subject" name="subject" required minLength={3} value={form.subject} onChange={onChange} placeholder="e.g. Question about a dissertation order" className={inputClass} />
      </div>
      <div>
        <label htmlFor="c-message" className={labelClass}>Message</label>
        <textarea id="c-message" name="message" required minLength={5} rows={6} value={form.message} onChange={onChange} className={`${inputClass} resize-y`} />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        {status !== "sending" && <Send size={15} aria-hidden />}
      </button>
    </form>
  );
}
