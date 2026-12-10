"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Loader2, Pencil, Plus, Trash2, UserRound, X } from "lucide-react";
import { Badge, adminInput, adminLabel } from "@/components/admin/ui";
import { useAdminAccount } from "@/components/admin/AdminAccount";
import { cn, getAvatar } from "@/lib/utils";
import { loadAdminOrders, isOpen, type AdminOrder } from "@/lib/adminOrders";
import {
  createWriter,
  deleteWriter,
  loadWriters,
  updateWriter,
  type Writer,
  type WriterInput,
} from "@/lib/adminWriters";

const EMPTY: WriterInput = { name: "", degree: "", subjects: [], email: "", whatsapp: "", active: true };
const btn =
  "inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50";

function WriterForm({
  initial,
  busy,
  onCancel,
  onSave,
}: {
  initial: WriterInput;
  busy: boolean;
  onCancel?: () => void;
  onSave: (w: WriterInput) => void;
}) {
  const [w, setW] = useState(initial);
  const [subjects, setSubjects] = useState(initial.subjects.join(", "));
  const submit = () => {
    if (w.name.trim().length < 2) return toast.error("Enter the writer's name.");
    if (w.email && !/^\S+@\S+\.\S+$/.test(w.email)) return toast.error("Enter a valid email address.");
    onSave({
      ...w,
      name: w.name.trim(),
      degree: w.degree.trim(),
      email: w.email.trim(),
      whatsapp: w.whatsapp.trim(),
      subjects: subjects
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
  };
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div>
        <label className={adminLabel}>Name</label>
        <input
          value={w.name}
          onChange={(e) => setW({ ...w, name: e.target.value })}
          placeholder="e.g. Dr. Sarah K."
          className={adminInput}
        />
      </div>
      <div>
        <label className={adminLabel}>Qualification</label>
        <input
          value={w.degree}
          onChange={(e) => setW({ ...w, degree: e.target.value })}
          placeholder="e.g. PhD, Psychology"
          className={adminInput}
        />
      </div>
      <div className="sm:col-span-2">
        <label className={adminLabel}>
          Subjects <span className="font-normal text-muted-foreground">(separate with commas)</span>
        </label>
        <input
          value={subjects}
          onChange={(e) => setSubjects(e.target.value)}
          placeholder="Psychology, Sociology, Social work"
          className={adminInput}
        />
      </div>
      <div>
        <label className={adminLabel}>
          Email <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          type="email"
          value={w.email}
          onChange={(e) => setW({ ...w, email: e.target.value })}
          className={adminInput}
        />
      </div>
      <div>
        <label className={adminLabel}>
          WhatsApp <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <input
          value={w.whatsapp}
          onChange={(e) => setW({ ...w, whatsapp: e.target.value })}
          placeholder="+44 7700 900123"
          className={adminInput}
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-ink sm:col-span-2">
        <input
          type="checkbox"
          checked={w.active}
          onChange={(e) => setW({ ...w, active: e.target.checked })}
          className="h-4 w-4 accent-slate-900"
        />
        Available for new orders
      </label>
      <div className="flex justify-end gap-2 sm:col-span-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
          >
            Cancel
          </button>
        )}
        <button type="button" onClick={submit} disabled={busy} className={btn}>
          {busy && <Loader2 size={15} className="animate-spin" />} Save writer
        </button>
      </div>
    </div>
  );
}

export default function WritersManager() {
  // Only a super admin can remove writers.
  const isSuper = useAdminAccount().account?.role === "super_admin";
  const [writers, setWriters] = useState<Writer[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([loadWriters(), loadAdminOrders()]).then(([w, o]) => {
      setWriters(w);
      setOrders(o);
      setLoading(false);
    });
  }, []);

  /** Open orders (pending + active) per writer name. */
  const workload = useMemo(() => {
    const map = new Map<string, number>();
    for (const o of orders)
      if (o.assignedWriter && isOpen(o)) map.set(o.assignedWriter, (map.get(o.assignedWriter) ?? 0) + 1);
    return map;
  }, [orders]);

  const note = (msg: string) => toast.success(msg);

  const add = async (input: WriterInput) => {
    setBusy("add");
    try {
      const w = await createWriter(input);
      setWriters((list) => [...list, w]);
      setAdding(false);
      note(`${w.name} added`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const save = async (id: string, input: WriterInput) => {
    setBusy(id);
    try {
      const w = await updateWriter(id, input);
      setWriters((list) => list.map((x) => (x._id === id ? w : x)));
      setEditing(null);
      note(`${w.name} updated`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  const remove = async (w: Writer) => {
    if (!confirm(`Remove ${w.name}? Orders already assigned keep their name.`)) return;
    setBusy(w._id);
    try {
      await deleteWriter(w._id);
      setWriters((list) => list.filter((x) => x._id !== w._id));
      note(`${w.name} removed`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setBusy(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-32 items-center justify-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-ink">{writers.filter((w) => w.active).length}</span> available ·{" "}
          {writers.length} total
        </p>
        {!adding && (
          <button
            onClick={() => {
              setAdding(true);
              setEditing(null);
            }}
            className={btn}
          >
            <Plus size={15} /> Add writer
          </button>
        )}
      </div>

      {adding && (
        <div className="mt-4 rounded-lg border border-border bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold text-ink">New writer</p>
            <button
              onClick={() => setAdding(false)}
              aria-label="Close"
              className="rounded p-1 text-muted-foreground hover:bg-white hover:text-ink"
            >
              <X size={16} />
            </button>
          </div>
          <WriterForm initial={EMPTY} busy={busy === "add"} onCancel={() => setAdding(false)} onSave={add} />
        </div>
      )}

      {writers.length === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-border p-10 text-center">
          <UserRound size={28} className="mx-auto text-muted-foreground/50" />
          <p className="mt-2 text-sm text-muted-foreground">
            No writers yet. Add your first writer to start assigning orders.
          </p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-border rounded-lg border border-border">
          {writers.map((w) => (
            <li key={w._id} className="px-4 py-3.5">
              {editing === w._id ? (
                <WriterForm
                  initial={{
                    name: w.name,
                    degree: w.degree,
                    subjects: w.subjects,
                    email: w.email,
                    whatsapp: w.whatsapp,
                    active: w.active,
                  }}
                  busy={busy === w._id}
                  onCancel={() => setEditing(null)}
                  onSave={(input) => save(w._id, input)}
                />
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                      w.active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500",
                    )}
                  >
                    {getAvatar(w.name.replace(/^Dr\.\s*/, ""))}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                      {w.name}
                      {!w.active && <Badge tone="neutral">Unavailable</Badge>}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {[w.degree, w.subjects.join(", ")].filter(Boolean).join(" · ") || "No details yet"}
                    </p>
                  </div>
                  <span className="whitespace-nowrap text-xs text-muted-foreground">
                    <span className="font-semibold text-ink tabular-nums">{workload.get(w.name) ?? 0}</span>{" "}
                    {(workload.get(w.name) ?? 0) === 1 ? "open order" : "open orders"}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => {
                        setEditing(w._id);
                        setAdding(false);
                      }}
                      disabled={busy !== null}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-secondary disabled:opacity-50"
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    {isSuper && (
                    <button
                      onClick={() => remove(w)}
                      disabled={busy !== null}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
                    >
                      {busy === w._id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />} Remove
                    </button>
                    )}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
