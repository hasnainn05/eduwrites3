"use client";

import { useState } from "react";
import { Edit2, Trash2, X, Save, Plus } from "lucide-react";
import { SERVICES } from "@/lib/services";
import {
  Panel,
  SearchInput,
  adminInput,
  adminLabel,
  btnGhost,
  btnPrimary,
} from "@/components/admin/ui";

interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
}

const SEED: Service[] = SERVICES.map((s, i) => ({
  id: i + 1,
  title: s.name,
  slug: s.slug,
  description: s.intro,
}));

const empty = { title: "", slug: "", description: "" };

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>(SEED);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Omit<Service, "id">>(empty);

  const filtered = services.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const openAdd = () => {
    setEditingId(null);
    setFormData(empty);
    setShowModal(true);
  };

  const openEdit = (s: Service) => {
    setEditingId(s.id);
    setFormData({ title: s.title, slug: s.slug, description: s.description });
    setShowModal(true);
  };

  const save = () => {
    if (editingId) {
      setServices(services.map((s) => (s.id === editingId ? { ...s, ...formData } : s)));
    } else {
      setServices([...services, { id: Math.max(...services.map((s) => s.id), 0) + 1, ...formData }]);
    }
    setShowModal(false);
  };

  const remove = (id: number) => setServices(services.filter((s) => s.id !== id));

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Services</h1>
          <p className="mt-1 text-sm text-muted-foreground">The services shown across your site.</p>
        </div>
        <button onClick={openAdd} className={btnPrimary}>
          <Plus size={16} /> Add service
        </button>
      </div>

      <div className="max-w-md">
        <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search services…" />
      </div>

      <Panel className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-semibold">Service</th>
                <th className="px-5 py-3 font-semibold">Slug</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((s) => (
                <tr key={s.id} className="transition-colors hover:bg-secondary/40">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">{s.title}</p>
                    <p className="mt-0.5 line-clamp-1 max-w-md text-xs text-muted-foreground">{s.description}</p>
                  </td>
                  <td className="px-5 py-4 font-mono text-xs text-muted-foreground">/{s.slug}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openEdit(s)}
                        className="rounded-md p-2 text-ink transition-colors hover:bg-secondary"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => remove(s.id)}
                        className="rounded-md p-2 text-red-500 transition-colors hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">No services found.</p>
        )}
      </Panel>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-xl border border-border bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-xl font-medium text-ink">
                {editingId ? "Edit service" : "Add service"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-md p-2 text-muted-foreground hover:bg-secondary hover:text-ink"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className={adminLabel}>Service name</label>
                <input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className={adminInput}
                  placeholder="e.g. Essay"
                />
              </div>
              <div>
                <label className={adminLabel}>Slug (URL)</label>
                <input
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className={adminInput}
                  placeholder="e.g. essay"
                />
              </div>
              <div>
                <label className={adminLabel}>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className={`${adminInput} resize-y`}
                  rows={4}
                  placeholder="Short description shown on the service page"
                />
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowModal(false)} className={`${btnGhost} flex-1`}>
                Cancel
              </button>
              <button onClick={save} className={`${btnPrimary} flex-1`}>
                <Save size={16} /> {editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
