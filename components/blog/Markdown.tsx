// A small Markdown renderer for blog articles: "## " and "### " headings,
// paragraphs, "- " and "1. " lists, "> " tips, **bold**, *italic* and
// [links](/path). Links starting with "/" are put in the page's language.
import Link from "next/link";
import type { ReactNode } from "react";
import { localePath, type Locale } from "@/lib/i18n/config";

export const headingId = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The article's "## " headings, for the table of contents. */
export const tableOfContents = (body: string) =>
  body
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => ({ id: headingId(l.slice(3)), text: l.slice(3) }));

function inline(text: string, lang: Locale): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = out.length;
    if (m[1]) out.push(<strong key={k} className="font-semibold text-ink">{m[1]}</strong>);
    else if (m[2]) out.push(<em key={k}>{m[2]}</em>);
    else if (m[4].startsWith("/"))
      out.push(
        <Link key={k} href={localePath(lang, m[4])} className="font-medium text-ink underline underline-offset-4">
          {m[3]}
        </Link>,
      );
    else
      out.push(
        <a key={k} href={m[4]} rel="noopener" className="font-medium text-ink underline underline-offset-4">
          {m[3]}
        </a>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function Markdown({ body, lang }: { body: string; lang: Locale }) {
  const blocks: ReactNode[] = [];
  const lines = body.trim().split("\n");
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    const k = blocks.length;
    if (!line) {
      i++;
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={k} id={headingId(line.slice(3))} className="mt-12 scroll-mt-24 font-serif text-2xl font-medium text-ink sm:text-3xl">
          {line.slice(3)}
        </h2>,
      );
      i++;
    } else if (line.startsWith("### ")) {
      blocks.push(<h3 key={k} className="mt-8 text-lg font-semibold text-ink">{line.slice(4)}</h3>);
      i++;
    } else if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i].trim())) items.push(lines[i++].trim().replace(/^(- |\d+\. )/, ""));
      const List = ordered ? "ol" : "ul";
      blocks.push(
        <List key={k} className={`mt-5 space-y-2 pl-6 leading-relaxed text-foreground/90 ${ordered ? "list-decimal" : "list-disc"} marker:text-gold`}>
          {items.map((it, j) => (
            <li key={j}>{inline(it, lang)}</li>
          ))}
        </List>,
      );
    } else if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) quote.push(lines[i++].trim().slice(2));
      blocks.push(
        <aside key={k} className="mt-6 rounded-lg border-l-4 border-gold bg-gold-soft/50 px-5 py-4 leading-relaxed text-ink">
          {inline(quote.join(" "), lang)}
        </aside>,
      );
    } else {
      const para: string[] = [];
      while (i < lines.length && lines[i].trim() && !/^(#|- |\d+\. |> )/.test(lines[i].trim())) para.push(lines[i++].trim());
      blocks.push(
        <p key={k} className="mt-5 leading-relaxed text-foreground/90">
          {inline(para.join(" "), lang)}
        </p>,
      );
    }
  }
  return <>{blocks}</>;
}
