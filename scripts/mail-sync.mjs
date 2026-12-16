// Admin → Inbox, receiving. Run by .github/workflows/mail-sync.yml every few
// minutes: reads new emails from the Hostinger mailbox (info@eduwrites.com)
// over IMAP and sends each one to the website (/api/mail/mailbox-sync), which
// saves it in Admin → Inbox. The website remembers where the last check
// stopped (the last UID), so each email is sent once.
//
// Nothing changes in the mailbox: messages are read with BODY.PEEK, so they
// stay unread in Hostinger.
//
// Settings (GitHub → Settings → Secrets and variables → Actions):
//   IMAP_PASSWORD     secret, the mailbox password
//   MAIL_SYNC_SECRET  secret, the same value as in Cloudflare
//   IMAP_USER / IMAP_HOST / SITE_URL  optional (info@eduwrites.com,
//                     imap.hostinger.com, https://eduwrites.com)
//
// The repository is public, so its job logs are public: this script prints
// counts only, never addresses, subjects or message text.
import { createHmac } from "node:crypto";
import net from "node:net";
import tls from "node:tls";

const FIRST_RUN_DAYS = 14; // the first check imports the last two weeks
const PER_RUN = 40; // at most this many emails per check
const MAX_BYTES = 30 * 1024 * 1024;
const TIMEOUT_MS = 30_000;

const env = process.env;
const USER = env.IMAP_USER || "info@eduwrites.com";
const HOST = env.IMAP_HOST || "imap.hostinger.com";
const PORT = Number(env.IMAP_PORT || 993);
const SITE = (env.SITE_URL || "https://eduwrites.com").replace(/\/$/, "");

/** A minimal IMAP client: enough for LOGIN, SELECT, UID SEARCH and UID FETCH. */
class Imap {
  constructor(sock) {
    this.sock = sock;
    this.buf = Buffer.alloc(0);
    this.waiters = [];
    this.closed = null;
    sock.on("data", (d) => {
      this.buf = Buffer.concat([this.buf, d]);
      this.wake();
    });
    const end = (e) => {
      this.closed = e || new Error("IMAP connection closed");
      this.wake();
    };
    sock.on("error", end);
    sock.on("close", () => end());
    this.n = 0;
  }

  wake() {
    const w = this.waiters;
    this.waiters = [];
    w.forEach((f) => f());
  }

  async more() {
    if (this.closed) throw this.closed;
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("IMAP timeout")), TIMEOUT_MS);
      this.waiters.push(() => {
        clearTimeout(t);
        resolve();
      });
    });
  }

  async line() {
    for (;;) {
      const i = this.buf.indexOf("\r\n");
      if (i >= 0) {
        const out = this.buf.subarray(0, i).toString("utf8");
        this.buf = this.buf.subarray(i + 2);
        return out;
      }
      await this.more();
    }
  }

  async bytes(n) {
    while (this.buf.length < n) await this.more();
    const out = Buffer.from(this.buf.subarray(0, n));
    this.buf = this.buf.subarray(n);
    return out;
  }

  /** Send a command; returns the untagged lines and any literals (message bodies). */
  async command(cmd) {
    const tag = `A${++this.n}`;
    this.sock.write(`${tag} ${cmd}\r\n`);
    const lines = [];
    const literals = [];
    for (;;) {
      let l = await this.line();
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
    if (!l.startsWith("* OK")) throw new Error("Unexpected greeting from the mail server");
  }

  async close() {
    try {
      await this.command("LOGOUT");
    } catch {
      /* closing anyway */
    }
    this.sock.destroy();
  }
}

function open() {
  return new Promise((resolve, reject) => {
    const sock =
      env.IMAP_TLS === "off"
        ? net.connect({ host: HOST, port: PORT })
        : tls.connect({ host: HOST, port: PORT, servername: HOST });
    const t = setTimeout(() => {
      sock.destroy();
      reject(new Error("Timed out connecting"));
    }, TIMEOUT_MS);
    sock.once(env.IMAP_TLS === "off" ? "connect" : "secureConnect", () => {
      clearTimeout(t);
      resolve(new Imap(sock));
    });
    sock.once("error", (e) => {
      clearTimeout(t);
      reject(e);
    });
  });
}

/** Call the website, signed with MAIL_SYNC_SECRET. */
async function site(op, body = Buffer.alloc(0), contentType = "application/octet-stream") {
  const time = String(Date.now());
  const sig = createHmac("sha256", env.MAIL_SYNC_SECRET || "")
    .update(Buffer.concat([Buffer.from(`${time}\n${op}\n`), body]))
    .digest("hex");
  const isGet = op === "state";
  const res = await fetch(`${SITE}/api/mail/mailbox-sync${isGet ? "" : `?op=${op}`}`, {
    method: isGet ? "GET" : "POST",
    headers: { "x-sync-time": time, "x-sync-signature": sig, ...(isGet ? {} : { "content-type": contentType }) },
    body: isGet ? undefined : body,
  });
  if (!res.ok) throw new Error(`Website answered ${res.status} (${op})`);
  return res.json();
}

const quote = (s) => `"${String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
const imapDate = (d) =>
  `${d.getUTCDate()}-${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getUTCMonth()]}-${d.getUTCFullYear()}`;

async function main() {
  if (!env.IMAP_PASSWORD || !env.MAIL_SYNC_SECRET) {
    console.log("IMAP_PASSWORD or MAIL_SYNC_SECRET is not set in GitHub; nothing to do.");
    return;
  }
  const state = await site("state");
  let client;
  let step = "connecting to the mail server";
  let saved = 0;
  let validity = "";
  let last = 0;
  try {
    client = await open();
    await client.greeting();
    step = "logging in";
    await client.command(`LOGIN ${quote(USER)} ${quote(env.IMAP_PASSWORD)}`);
    step = "opening the inbox";
    const sel = await client.command("SELECT INBOX");
    validity = sel.lines.map((l) => l.match(/UIDVALIDITY (\d+)/)?.[1]).find(Boolean) || "";
    // A new UIDVALIDITY means the mailbox was rebuilt: start again by date.
    last = validity && validity === state.validity ? Number(state.lastUid || 0) : 0;

    step = "looking for new emails";
    const search = last
      ? await client.command(`UID SEARCH UID ${last + 1}:*`)
      : await client.command(`UID SEARCH SINCE ${imapDate(new Date(Date.now() - FIRST_RUN_DAYS * 86400_000))}`);
    const uids = search.lines
      .filter((l) => l.startsWith("* SEARCH"))
      .flatMap((l) => l.slice(8).trim().split(/\s+/))
      .filter(Boolean)
      .map(Number)
      .filter((u) => u > last)
      .sort((a, b) => a - b)
      .slice(0, PER_RUN);

    for (const uid of uids) {
      step = `reading email ${uid}`;
      const res = await client.command(`UID FETCH ${uid} (UID BODY.PEEK[])`);
      const raw = res.literals[0];
      step = `saving email ${uid}`;
      if (raw) {
        await site("email", raw, "message/rfc822");
        saved++;
      }
      last = uid;
    }
    await site("report", Buffer.from(JSON.stringify({ ok: true, validity, lastUid: last, saved, user: USER })), "application/json");
    console.log(`Mailbox check: ${saved} new email(s)${uids.length === PER_RUN ? ", more next time" : ""}`);
  } catch (e) {
    const error = `${String(e?.message || e).slice(0, 250)} (while ${step})`;
    // Keep the progress made before the problem, so those emails aren't sent again.
    const progress = validity ? { validity, lastUid: last } : {};
    // The problem shows in Admin → Inbox. The job only fails (and GitHub emails
    // about it) when the website itself can't be told.
    console.error(`Mailbox check failed while ${step}`);
    await site("report", Buffer.from(JSON.stringify({ ok: false, error, user: USER, ...progress })), "application/json").catch((err) => {
      console.error(String(err?.message || err));
      process.exitCode = 1;
    });
  } finally {
    await client?.close();
  }
}

await main();
