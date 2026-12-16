// Admin → Inbox, receiving: read new emails from the Hostinger mailbox
// (info@eduwrites.com) over IMAP and hand each one to the app's
// /api/mail/inbound-email (signed, like cf-worker.js's email handler).
// Runs every few minutes (cron in wrangler.jsonc) and on "Check now".
//
// Nothing changes in the mailbox: messages are read with BODY.PEEK, so they
// stay unread in Hostinger. The last UID read is kept in the settings table
// (key "imap_state"), with the time and outcome of the last check.
//
// Settings: IMAP_PASSWORD (secret, the mailbox password); IMAP_USER
// (default info@eduwrites.com), IMAP_HOST (default imap.hostinger.com),
// IMAP_PORT (default 993), IMAP_TLS ("off" only for a local test server).
import { connect } from "cloudflare:sockets";

const STATE_KEY = "imap_state";
const FIRST_RUN_DAYS = 14; // the first check imports the last two weeks
const PER_RUN = 25; // at most this many emails per check
const MAX_BYTES = 30 * 1024 * 1024;
const TIMEOUT_MS = 25_000;

const enc = new TextEncoder();
const dec = new TextDecoder();

function withTimeout(promise, what) {
  let t;
  return Promise.race([
    promise.finally(() => clearTimeout(t)),
    new Promise((_, reject) => (t = setTimeout(() => reject(new Error(`IMAP timeout (${what})`)), TIMEOUT_MS))),
  ]);
}

/** A minimal IMAP client: enough for LOGIN, SELECT, UID SEARCH and UID FETCH. */
class Imap {
  constructor(host, port, tls) {
    this.sock = connect({ hostname: host, port }, { secureTransport: tls ? "on" : "off", allowHalfOpen: false });
    this.reader = this.sock.readable.getReader();
    this.writer = this.sock.writable.getWriter();
    this.buf = new Uint8Array(0);
    this.n = 0;
  }

  async more() {
    const { value, done } = await withTimeout(this.reader.read(), "read");
    if (done) throw new Error("IMAP connection closed");
    const next = new Uint8Array(this.buf.length + value.length);
    next.set(this.buf);
    next.set(value, this.buf.length);
    this.buf = next;
  }

  async line() {
    for (;;) {
      const i = this.buf.findIndex((b, k) => b === 13 && this.buf[k + 1] === 10);
      if (i >= 0) {
        const out = dec.decode(this.buf.subarray(0, i));
        this.buf = this.buf.subarray(i + 2);
        return out;
      }
      await this.more();
    }
  }

  async bytes(n) {
    while (this.buf.length < n) await this.more();
    const out = this.buf.slice(0, n);
    this.buf = this.buf.subarray(n);
    return out;
  }

  /** Send a command; returns the untagged lines and any literals (e.g. message bodies). */
  async command(cmd) {
    const tag = `A${++this.n}`;
    await this.writer.write(enc.encode(`${tag} ${cmd}\r\n`));
    const lines = [];
    const literals = [];
    for (;;) {
      let l = await this.line();
      // A line ending in {n} is followed by n bytes of data, then the rest of the line.
      let m;
      while ((m = l.match(/\{(\d+)\}$/))) {
        const size = Number(m[1]);
        if (size > MAX_BYTES) throw new Error(`Email too large (${size} bytes)`);
        literals.push(await this.bytes(size));
        l = l.slice(0, -m[0].length) + "{}" + (await this.line());
      }
      if (l.startsWith(`${tag} `)) {
        const status = l.slice(tag.length + 1);
        if (!status.startsWith("OK")) throw new Error(status.replace(/^(NO|BAD)\s*/, "").slice(0, 200) || "IMAP error");
        return { lines, literals };
      }
      lines.push(l);
    }
  }

  async greeting() {
    const l = await this.line();
    if (!l.startsWith("* OK")) throw new Error(`Unexpected greeting: ${l.slice(0, 100)}`);
  }

  async close() {
    try {
      await withTimeout(this.command("LOGOUT"), "logout");
    } catch {
      /* closing anyway */
    }
    try {
      await this.sock.close();
    } catch {
      /* already closed */
    }
  }
}

const quote = (s) => `"${String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
const imapDate = (d) =>
  `${d.getUTCDate()}-${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getUTCMonth()]}-${d.getUTCFullYear()}`;

async function readState(db) {
  const row = await db.prepare(`SELECT value FROM settings WHERE key = ?`).bind(STATE_KEY).first();
  try {
    return row ? JSON.parse(row.value) : {};
  } catch {
    return {};
  }
}

async function writeState(db, state) {
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_by, updated_at) VALUES (?, ?, 'imap', ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    )
    .bind(STATE_KEY, JSON.stringify(state), new Date().toISOString())
    .run();
}

/**
 * Check the mailbox once. `deliver(raw)` saves one email (returns true when
 * saved or already there). Returns a summary; the outcome is also stored.
 */
export async function syncMailbox(env, deliver) {
  const password = env.IMAP_PASSWORD;
  if (!password) return { ok: false, skipped: "IMAP_PASSWORD is not set" };
  const db = env.DB;
  const state = await readState(db);
  const started = new Date().toISOString();
  const user = env.IMAP_USER || "info@eduwrites.com";
  const client = new Imap(env.IMAP_HOST || "imap.hostinger.com", Number(env.IMAP_PORT || 993), env.IMAP_TLS !== "off");
  let saved = 0;
  let step = "connecting to the mail server";
  try {
    await client.greeting();
    step = "logging in";
    await client.command(`LOGIN ${quote(user)} ${quote(password)}`);
    step = "opening the inbox";
    const sel = await client.command("SELECT INBOX");
    const validity = sel.lines.map((l) => l.match(/UIDVALIDITY (\d+)/)?.[1]).find(Boolean) || "";
    // A new UIDVALIDITY means the mailbox was rebuilt: start again by date.
    let last = validity && validity === state.validity ? Number(state.lastUid || 0) : 0;

    step = "looking for new emails";
    const search = last
      ? await client.command(`UID SEARCH UID ${last + 1}:*`)
      : await client.command(`UID SEARCH SINCE ${imapDate(new Date(Date.now() - FIRST_RUN_DAYS * 86400_000))}`);
    const uids = search.lines
      .filter((l) => l.startsWith("* SEARCH"))
      .flatMap((l) => l.slice(8).trim().split(/\s+/))
      .map(Number)
      .filter((u) => u > last)
      .sort((a, b) => a - b)
      .slice(0, PER_RUN);

    for (const uid of uids) {
      step = `reading email ${uid}`;
      const res = await client.command(`UID FETCH ${uid} (UID BODY.PEEK[])`);
      step = `saving email ${uid}`;
      const raw = res.literals[0];
      if (raw && !(await deliver(raw))) throw new Error(`Couldn't save email UID ${uid}`);
      if (raw) saved++;
      last = uid;
      // Remember progress after each email, so a timeout doesn't repeat work.
      await writeState(db, { ...state, validity, lastUid: last, lastCheck: started, lastOk: started, error: null, user });
    }
    await writeState(db, {
      ...state,
      validity,
      lastUid: last,
      lastCheck: started,
      lastOk: started,
      error: null,
      user,
      lastSaved: saved || state.lastSaved || 0,
    });
    return { ok: true, saved, pending: uids.length === PER_RUN };
  } catch (e) {
    const error = `${String(e?.message || e).slice(0, 250)} (while ${step})`;
    await writeState(db, { ...state, lastCheck: started, error, user }).catch(() => {});
    return { ok: false, saved, error };
  } finally {
    await client.close();
  }
}

/** The mailbox check's last outcome, for the admin Inbox. */
export async function mailboxStatus(env) {
  const s = await readState(env.DB);
  return {
    configured: Boolean(env.IMAP_PASSWORD),
    user: env.IMAP_USER || "info@eduwrites.com",
    lastCheck: s.lastCheck || null,
    lastOk: s.lastOk || null,
    error: s.error || null,
  };
}
