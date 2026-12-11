"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { ArrowLeft, Loader2, Mail, Plus, Save, Trash2 } from "lucide-react";
import { Panel, adminInput, adminLabel } from "@/components/admin/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn } from "@/lib/utils";
import { leadApi } from "@/lib/adminLeads";

type EmailTemplate = { id: string; name: string; subject: string; body: string };
type Templates = { whatsapp: string; email: EmailTemplate[] };

/** Saved messages for leads: the WhatsApp greeting and email templates. */
export default function LeadTemplates() {
  const [t, setT] = useState<Templates | null>(null);
  const [saved, setSaved] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    leadApi<Templates>("/api/admin/leads/templates")
      .then((d) => {
        setT(d);
        setSaved(JSON.stringify(d));
      })
      .catch(() => toast.error("Couldn't load templates. Please refresh."));
  }, []);

  if (!t)
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );

  const dirty = JSON.stringify(t) !== saved;
  const setEmail = (i: number, patch: Partial<EmailTemplate>) =>
    setT({ ...t, email: t.email.map((e, j) => (j === i ? { ...e, ...patch } : e)) });

  const save = async () => {
    setBusy(true);
    try {
      const d = await leadApi<Templates>("/api/admin/leads/templates", { method: "PUT", body: JSON.stringify(t) });
      setT(d);
      setSaved(JSON.stringify(d));
      toast.success("Templates saved");
    } catch (e: any) {
      toast.error(e?.message || "Couldn't save");
    }
    setBusy(false);
  };

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <Link href="/admin/leads" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink">
        <ArrowLeft size={15} /> Leads
      </Link>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Message templates</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ready-made messages for leads. <code className="rounded bg-secondary px-1">{"{first_name}"}</code> and{" "}
            <code className="rounded bg-secondary px-1">{"{name}"}</code> are replaced with the lead&apos;s name.
          </p>
        </div>
        <button
          onClick={save}
          disabled={busy || !dirty}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save templates
        </button>
      </div>

      <Panel className="p-5">
        <h2 className="flex items-center gap-2 font-semibold text-ink">
          <WhatsAppIcon size={16} className="!text-[#25D366]" /> WhatsApp greeting
        </h2>
        <p className="text-sm text-muted-foreground">Filled in when you click WhatsApp on a lead; you can edit it before sending.</p>
        <textarea
          aria-label="WhatsApp greeting"
          rows={3}
          value={t.whatsapp}
          onChange={(e) => setT({ ...t, whatsapp: e.target.value })}
          className={cn(adminInput, "mt-3 h-auto resize-y py-2.5")}
        />
      </Panel>

      <Panel className="p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <Mail size={16} /> Email templates
          </h2>
          <button
            onClick={() =>
              setT({
                ...t,
                email: [...t.email, { id: crypto.randomUUID().slice(0, 8), name: "New template", subject: "", body: "" }],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm font-semibold text-ink hover:bg-secondary"
          >
            <Plus size={14} /> Add template
          </button>
        </div>
        <div className="mt-4 space-y-4">
          {t.email.map((e, i) => (
            <div key={e.id} className="rounded-lg border border-border p-4">
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label htmlFor={`tn-${e.id}`} className={adminLabel}>
                    Template name
                  </label>
                  <input
                    id={`tn-${e.id}`}
                    value={e.name}
                    onChange={(ev) => setEmail(i, { name: ev.target.value })}
                    className={cn(adminInput, "py-2")}
                  />
                </div>
                <button
                  onClick={() => setT({ ...t, email: t.email.filter((_, j) => j !== i) })}
                  aria-label={`Remove ${e.name}`}
                  className="rounded-md border border-border p-2.5 text-muted-foreground hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <label htmlFor={`ts-${e.id}`} className={cn(adminLabel, "mt-3 block")}>
                Subject
              </label>
              <input
                id={`ts-${e.id}`}
                value={e.subject}
                onChange={(ev) => setEmail(i, { subject: ev.target.value })}
                className={cn(adminInput, "py-2")}
              />
              <label htmlFor={`tb-${e.id}`} className={cn(adminLabel, "mt-3 block")}>
                Message
              </label>
              <textarea
                id={`tb-${e.id}`}
                rows={6}
                value={e.body}
                onChange={(ev) => setEmail(i, { body: ev.target.value })}
                className={cn(adminInput, "h-auto resize-y py-2.5 leading-relaxed")}
              />
            </div>
          ))}
          {t.email.length === 0 && <p className="text-sm text-muted-foreground">No email templates yet.</p>}
        </div>
      </Panel>
    </div>
  );
}
