// Admin panel (browser): types and helpers for the inbox and campaigns.

export type MailAttachment = { name: string; key: string; size: number; type: string };

export type MailMessage = {
  id: string;
  direction: "in" | "out";
  contactEmail: string;
  contactName: string;
  from: string;
  to: string;
  subject: string;
  text: string;
  hasHtml: boolean;
  messageId: string;
  attachments: MailAttachment[];
  read: boolean;
  by: string;
  campaignId: string;
  createdAt: string;
};

export type Conversation = {
  email: string;
  name: string;
  subject: string;
  snippet: string;
  lastAt: string;
  lastDirection: "in" | "out";
  unread: number;
  count: number;
  leadId: string;
  userId: string;
};

export type ConversationDetail = {
  email: string;
  name: string;
  messages: MailMessage[];
  lead: { id: string; status: string } | null;
  user: { id: string } | null;
  unsubscribed: boolean;
  junk: boolean;
};

export type MailDraft = {
  id: string;
  to: string;
  name: string;
  subject: string;
  body: string;
  inReplyTo: string;
  by: string;
  createdAt: string;
  updatedAt: string;
};

export type Campaign = {
  id: string;
  subject: string;
  body: string;
  language: string;
  audience: string;
  total: number;
  sent: number;
  failed: number;
  status: "sending" | "paused" | "sent";
  created_by: string | null;
  created_at: string;
  finished_at: string | null;
};

export type UploadFile = { name: string; type: string; content: string; size: number };

export const MAX_ATTACH_BYTES = 15 * 1024 * 1024;

/** Read files as base64 for the send API. */
export function readFiles(files: File[]): Promise<UploadFile[]> {
  return Promise.all(
    files.map(
      (f) =>
        new Promise<UploadFile>((resolve, reject) => {
          const r = new FileReader();
          r.onload = () => resolve({ name: f.name, type: f.type, size: f.size, content: String(r.result).split(",")[1] ?? "" });
          r.onerror = () => reject(r.error);
          r.readAsDataURL(f);
        }),
    ),
  );
}

export const fileSize = (n: number) =>
  n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;

/** "14:05" today, "12 Mar" this year, "12 Mar 2025" before. */
export function mailDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(d.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }) });
}

export const mailDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

export const reSubject = (s: string) => (/^re:/i.test(s.trim()) ? s.trim() : `Re: ${s.trim() || "Your message"}`);

export const CAMPAIGN_LANGUAGES = [
  { id: "en", label: "English" },
  { id: "fr", label: "French" },
  { id: "de", label: "German" },
  { id: "es", label: "Spanish" },
  { id: "it", label: "Italian" },
  { id: "pt", label: "Portuguese" },
  { id: "nl", label: "Dutch" },
  { id: "ar", label: "Arabic" },
  { id: "zh", label: "Chinese" },
  { id: "ru", label: "Russian" },
  { id: "tr", label: "Turkish" },
  { id: "pl", label: "Polish" },
  { id: "id", label: "Indonesian" },
  { id: "sv", label: "Swedish" },
];
