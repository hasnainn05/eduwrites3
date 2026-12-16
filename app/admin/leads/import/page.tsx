"use client";

import MarketChoices from "@/components/admin/MarketChoices";
import { importMarket } from "@/lib/leadMarkets";

import { useRef, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { ArrowLeft, CheckCircle2, FileUp, Loader2 } from "lucide-react";
import { Panel, adminInput } from "@/components/admin/ui";
import { cn } from "@/lib/utils";
import { leadApi } from "@/lib/adminLeads";
import {
  COUNTRY_CODES,
  LEAD_FIELDS,
  decodeFile,
  guessCountryCode,
  guessMapping,
  parseTable,
  toLeads,
  type Mapping,
} from "@/lib/leadFile";

const CHUNK = 500;

/** Import leads from a file: Meta's lead download (CSV) or any CSV/TSV. */
export default function ImportLeads() {
  const input = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [rows, setRows] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Mapping>({});
  const [country,setCountry]=useState("");
  const [language,setLanguage]=useState("");
  const [countryCode, setCountryCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ added: number; duplicates: number; invalid: number } | null>(null);

  const headers = rows[0] ?? [];
  const leads = rows.length > 1 ? toLeads(rows, mapping, countryCode) : [];
  const usable = leads.filter((l) => l.name || l.email || l.phone);

  const read = async (file: File | undefined) => {
    if (!file) return;
    setResult(null);
    try {
      const table = parseTable(decodeFile(await file.arrayBuffer()));
      if (table.length < 2) {
        toast.error("This file has no leads in it (a header row and at least one lead are needed).");
        return;
      }
      setCountry(""); setLanguage("");
      setFileName(file.name);
      setRows(table);
      const m = guessMapping(table[0]);
      setMapping(m);
      setCountryCode(m.phone !== undefined ? guessCountryCode(table.slice(1).map((r) => r[m.phone!] ?? "")) : "");
    } catch {
      toast.error("Couldn't read this file. Save it as CSV and try again.");
    }
  };

  const run = async () => {
    setBusy(true);
    const total = { added: 0, duplicates: 0, invalid: leads.length - usable.length };
    try {
      for (let i = 0; i < usable.length; i += CHUNK) {
        const r = await leadApi<{ added: number; duplicates: number; invalid: number }>("/api/admin/leads/import", {
          method: "POST",
          body: JSON.stringify({ rows: usable.slice(i, i + CHUNK).map(row=>importMarket(row,country,language)) }),
        });
        total.added += r.added;
        total.duplicates += r.duplicates;
        total.invalid += r.invalid;
      }
      setResult(total);
      toast.success(`${total.added} lead${total.added === 1 ? "" : "s"} imported`);
    } catch (e: any) {
      toast.error(e?.message || "Import failed. Please try again.");
    }
    setBusy(false);
  };

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <Link href="/admin/leads" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-ink">
        <ArrowLeft size={15} /> Leads
      </Link>
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Import leads</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload the lead file from Meta (Ads Manager or Meta Business Suite → Leads → Download → CSV), or any CSV
          spreadsheet. People already in your leads (same email, phone or Meta lead ID) are skipped.
        </p>
      </div>

      <Panel className="p-5">
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-border px-4 py-8 text-center transition-colors hover:border-[#3d5afe] hover:bg-[#eceeff]/50"
        >
          <FileUp size={22} className="text-[#3d5afe]" />
          <span className="text-sm font-semibold text-ink">{fileName || "Choose a lead file"}</span>
          <span className="text-xs text-muted-foreground">
            {fileName ? `${rows.length - 1} rows found · choose another file` : "CSV or TSV, as downloaded from Meta"}
          </span>
        </button>
        <input
          ref={input}
          type="file"
          accept=".csv,.tsv,.txt,text/csv"
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            read(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </Panel>

      {rows.length > 1 && !result && (
        <>
          <Panel className="p-5">
            <MarketChoices/>
            <h2 className="font-semibold text-ink">Country and language defaults</h2>
            <p className="text-sm text-muted-foreground">Only fills missing answers. Leave blank for files with several countries.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="text-sm">Country<input list="crm-countries" maxLength={80} className={adminInput} value={country} onChange={e=>setCountry(e.target.value)} placeholder="e.g. Canada"/></label>
              <label className="text-sm">Language<input list="crm-languages" maxLength={80} className={adminInput} value={language} onChange={e=>setLanguage(e.target.value)} placeholder="e.g. French"/></label>
            </div>
          </Panel>
          <Panel className="p-5">
            <h2 className="font-semibold text-ink">Columns</h2>
            <p className="text-sm text-muted-foreground">
              We matched the columns for you; change any that are wrong. Columns not listed here (like your form&apos;s
              questions) are kept as answers on each lead.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LEAD_FIELDS.map((f) => (
                <label key={f.key} className="text-sm">
                  <span className="mb-1 block font-medium text-ink">{f.label}</span>
                  <select
                    value={mapping[f.key] ?? ""}
                    onChange={(e) =>
                      setMapping((m) => ({ ...m, [f.key]: e.target.value === "" ? undefined : Number(e.target.value) }))
                    }
                    className={cn(adminInput, "select-chevron py-2", mapping[f.key] === undefined && "text-muted-foreground")}
                  >
                    <option value="">— not in file —</option>
                    {headers.map((h, i) => (
                      <option key={i} value={i}>
                        {h || `Column ${i + 1}`}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
              <label className="text-sm">
                <span className="mb-1 block font-medium text-ink">Phone numbers without a country code</span>
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className={cn(adminInput, "select-chevron py-2", !countryCode && "text-muted-foreground")}
                >
                  <option value="">Leave as they are</option>
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {countryCode
                    ? `e.g. 0612345678 becomes ${countryCode}612345678, so WhatsApp works.`
                    : "WhatsApp needs the country code, so pick one if your file has local numbers."}
                </span>
              </label>
            </div>
          </Panel>

          <Panel className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-border px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-ink">Preview</h2>
                <p className="text-xs text-muted-foreground">
                  {usable.length} lead{usable.length === 1 ? "" : "s"} ready
                  {leads.length > usable.length ? ` · ${leads.length - usable.length} rows without a name, email or phone will be skipped` : ""}
                </p>
              </div>
              <button
                onClick={run}
                disabled={busy || usable.length === 0}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#3d5afe] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8] disabled:opacity-50"
              >
                {busy ? <Loader2 size={15} className="animate-spin" /> : <FileUp size={15} />}
                {busy ? "Importing…" : `Import ${usable.length} lead${usable.length === 1 ? "" : "s"}`}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="px-5 py-2 font-semibold">Name</th>
                    <th className="px-3 py-2 font-semibold">Email</th>
                    <th className="px-3 py-2 font-semibold">Phone</th>
                    <th className="px-3 py-2 font-semibold">Campaign</th>
                    <th className="px-5 py-2 font-semibold">Answers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {usable.slice(0, 8).map((l, i) => (
                    <tr key={i}>
                      <td className="px-5 py-2.5 text-ink">{l.name || "—"}</td>
                      <td className="px-3 py-2.5">{l.email || "—"}</td>
                      <td className="px-3 py-2.5">{l.phone || "—"}</td>
                      <td className="max-w-[12rem] truncate px-3 py-2.5">{l.campaign || "—"}</td>
                      <td className="max-w-[16rem] truncate px-5 py-2.5 text-muted-foreground">
                        {l.answers.map((a) => `${a.q}: ${a.a}`).join(" · ") || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </>
      )}

      {result && (
        <Panel className="p-5">
          <p className="flex items-center gap-2 font-semibold text-emerald-700">
            <CheckCircle2 size={18} /> Import finished
          </p>
          <ul className="mt-2 space-y-1 text-sm text-ink">
            <li>
              <strong>{result.added}</strong> new lead{result.added === 1 ? "" : "s"} added
            </li>
            <li>
              <strong>{result.duplicates}</strong> already in your leads (skipped)
            </li>
            {result.invalid > 0 && (
              <li>
                <strong>{result.invalid}</strong> rows without a name, email or phone (skipped)
              </li>
            )}
          </ul>
          <div className="mt-4 flex gap-2">
            <Link
              href="/admin/leads"
              className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              View leads
            </Link>
            <button
              onClick={() => {
                setRows([]);
                setFileName("");
                setResult(null);
              }}
              className="inline-flex items-center rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-ink hover:bg-secondary"
            >
              Import another file
            </button>
          </div>
        </Panel>
      )}
    </div>
  );
}
