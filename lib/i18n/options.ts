// Translated labels for order options. The stored values (and the admin
// panel) stay English; only what the student sees is translated.
import {
  CITATION_STYLES,
  deadlinePresets,
  LANGUAGES,
  LEVELS,
  ORDER_TYPES,
  PAPER_TYPES,
  WRITER_TIERS,
  type OrderType,
  type PaperType,
} from "@/lib/orderPricing";
import type { Dict } from "@/lib/i18n/dictionaries/en";
import { fill } from "@/lib/i18n/format";

type O = Dict["options"];

const CHAPTER_RE = /^(thesis|dissertation)-(.+)$/;

export function paperLabel(o: O, value: string) {
  const ch = value.match(CHAPTER_RE);
  if (ch) {
    const doc = ch[1] === "thesis" ? o.thesis : o.dissertation;
    const chapter = o.chapters[ch[2] as keyof O["chapters"]] ?? ch[2];
    return fill(o.chapterLabel, { doc, chapter });
  }
  return o.papers[value as keyof O["papers"]] ?? PAPER_TYPES.writing.find((p) => p.value === value)?.label ?? value;
}

/** Paper types split into ungrouped items and translated groups, for <optgroup>. */
export function groupedPapers(o: O, type: OrderType) {
  const groups: { label: string | null; items: (PaperType & { text: string })[] }[] = [];
  for (const p of PAPER_TYPES[type]) {
    const ch = p.value.match(CHAPTER_RE);
    const label = ch
      ? fill(o.chaptersGroup, { doc: ch[1] === "thesis" ? o.thesis : o.dissertation })
      : p.group === "Data analysis"
        ? o.dataAnalysisGroup
        : null;
    const last = groups[groups.length - 1];
    const item = { ...p, text: paperLabel(o, p.value) };
    if (last && last.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }
  return groups;
}

export const orderTypes = (o: O) => ORDER_TYPES.map((t) => ({ ...t, label: o.orderTypes[t.value] }));
export const levels = (o: O) => LEVELS.map((l) => ({ ...l, label: o.levels[l.value as keyof O["levels"]] ?? l.label }));
export const languages = (o: O) =>
  LANGUAGES.map((l) => ({ ...l, label: o.languages[l.value as keyof O["languages"]] ?? l.label }));
export const deadlines = (o: O, dataAnalysis = false) =>
  deadlinePresets(dataAnalysis).map((d) => ({ ...d, label: o.deadlines[d.value as keyof O["deadlines"]] ?? d.label }));
export const citationStyles = (o: O) =>
  CITATION_STYLES.map((c) => ({ ...c, label: o.citation[c.value as keyof O["citation"]] ?? c.label }));
export const writerTiers = (o: O) =>
  WRITER_TIERS.map((w) => ({ ...w, ...(o.tiers[w.value as keyof O["tiers"]] ?? {}) }));
/** Subjects are stored in English; show them translated. */
export const subjectLabel = (o: O, subject: string) => o.subjects[subject] ?? subject;
export const levelLabel = (o: O, v?: string) => (v ? (o.levels[v as keyof O["levels"]] ?? v) : "");

/** Orders store the English paper-type label; show it in the page's language. */
export function paperFromLabel(o: O, label?: string) {
  if (!label) return "";
  const match = PAPER_TYPES.writing.find((p) => p.label === label);
  return match ? paperLabel(o, match.value) : label;
}
