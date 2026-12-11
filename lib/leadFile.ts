// Reading lead files in the browser: Meta's lead export (Ads Manager or
// Leads Center → Download → CSV), or any spreadsheet saved as CSV. Meta's
// files are often UTF-16 with tabs between columns, so the text encoding and
// the separator are detected rather than assumed.

/** Text from a file's bytes: UTF-8 or UTF-16 (with or without a byte-order mark). */
export function decodeFile(buf: ArrayBuffer): string {
  const b = new Uint8Array(buf);
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b.subarray(2));
  if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b.subarray(2));
  if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) return new TextDecoder("utf-8").decode(b.subarray(3));
  // No mark: lots of zero bytes in odd positions means UTF-16LE.
  let zeros = 0;
  const n = Math.min(b.length, 2000);
  for (let i = 1; i < n; i += 2) if (b[i] === 0) zeros++;
  if (n > 10 && zeros > n / 4) return new TextDecoder("utf-16le").decode(b);
  return new TextDecoder("utf-8").decode(b);
}

/** Rows of cells; the separator (tab, comma or semicolon) is picked from the first line. */
export function parseTable(text: string): string[][] {
  const first = text.split(/\r?\n/, 1)[0] ?? "";
  const counts = { "\t": first.split("\t").length, ",": first.split(",").length, ";": first.split(";").length };
  const sep = (Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? ",") as string;
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = false;
      } else cell += c;
    } else if (c === '"' && cell === "") quoted = true;
    else if (c === sep) {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      cell = "";
      if (row.some((x) => x.trim())) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim())) rows.push(row);
  return rows.map((r) => r.map((x) => x.trim()));
}

export const LEAD_FIELDS = [
  { key: "name", label: "Name" },
  { key: "firstName", label: "First name" },
  { key: "lastName", label: "Last name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone / WhatsApp" },
  { key: "campaign", label: "Campaign" },
  { key: "adName", label: "Ad" },
  { key: "formName", label: "Form" },
  { key: "platform", label: "Platform" },
  { key: "leadAt", label: "Date" },
  { key: "externalId", label: "Lead ID" },
] as const;
export type LeadFieldKey = (typeof LEAD_FIELDS)[number]["key"];
export type Mapping = Partial<Record<LeadFieldKey, number>>;

const norm = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

// Column names Meta and common spreadsheets use, best match first.
const GUESS: Record<LeadFieldKey, string[]> = {
  name: ["full_name", "name", "fullname", "your_name", "student_name", "contact_name"],
  firstName: ["first_name", "firstname", "given_name"],
  lastName: ["last_name", "lastname", "surname", "family_name"],
  email: ["email", "e_mail", "email_address", "work_email"],
  phone: ["phone_number", "phone", "mobile", "mobile_number", "whatsapp", "whatsapp_number", "contact_number", "telephone"],
  campaign: ["campaign_name", "campaign"],
  adName: ["ad_name", "ad"],
  formName: ["form_name", "form"],
  platform: ["platform"],
  leadAt: ["created_time", "date", "created", "created_at", "submitted", "timestamp"],
  externalId: ["id", "lead_id", "leadgen_id"],
};

// Meta columns that are bookkeeping, not answers worth keeping.
const SKIP = new Set(["ad_id", "adset_id", "adset_name", "campaign_id", "form_id", "is_organic", "lead_status", "inbox_url", "retailer_item_id"]);

/** Guess which column is which from the header row. */
export function guessMapping(headers: string[]): Mapping {
  const n = headers.map(norm);
  const m: Mapping = {};
  const used = new Set<number>();
  for (const f of LEAD_FIELDS) {
    for (const cand of GUESS[f.key]) {
      const i = n.findIndex((h, j) => !used.has(j) && h === cand);
      if (i >= 0) {
        m[f.key] = i;
        used.add(i);
        break;
      }
    }
  }
  return m;
}

/** "what_type_of_paper_do_you_need?" → "What type of paper do you need?" */
const pretty = (s: string) => {
  const t = s.replace(/_/g, " ").replace(/\s+/g, " ").trim();
  return t ? t[0].toUpperCase() + t.slice(1) : t;
};

export type ParsedLead = {
  name: string;
  email: string;
  phone: string;
  campaign: string;
  adName: string;
  formName: string;
  platform: string;
  leadAt?: string;
  externalId: string;
  answers: { q: string; a: string }[];
};

/** Turn the file's rows into leads using the mapping; other columns become answers. */
export function toLeads(rows: string[][], mapping: Mapping): ParsedLead[] {
  const [headers, ...data] = rows;
  if (!headers) return [];
  const mapped = new Set(Object.values(mapping).filter((v): v is number => v !== undefined));
  const get = (r: string[], k: LeadFieldKey) => (mapping[k] !== undefined ? (r[mapping[k]!] ?? "").trim() : "");
  return data.map((r) => {
    const name = get(r, "name") || [get(r, "firstName"), get(r, "lastName")].filter(Boolean).join(" ");
    const answers = headers
      .map((h, i) => ({ h, i }))
      .filter(({ h, i }) => !mapped.has(i) && !SKIP.has(norm(h)) && (r[i] ?? "").trim())
      .map(({ h, i }) => ({ q: pretty(h), a: pretty(r[i]) }));
    return {
      name,
      email: get(r, "email"),
      phone: get(r, "phone"),
      campaign: get(r, "campaign"),
      adName: get(r, "adName"),
      formName: get(r, "formName"),
      platform: get(r, "platform"),
      leadAt: get(r, "leadAt") || undefined,
      externalId: get(r, "externalId"),
      answers,
    };
  });
}
