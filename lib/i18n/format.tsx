import { Fragment, type ReactNode } from "react";

/** Fill {placeholders}: fill("{n} pages", { n: 3 }) → "3 pages". */
export function fill(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

/** Turn *emphasis* in a translated string into <em> (used for headings). */
export function rich(text: string, emClass?: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <em key={i} className={emClass}>
        {part}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
