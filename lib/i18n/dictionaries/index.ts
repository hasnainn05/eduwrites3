// Server-side access to the translations. Only the page's own language is
// sent to the browser (via I18nProvider).
import type { Locale } from "@/lib/i18n/config";
import en, { type Dict } from "./en";
import fr from "./fr";
import de from "./de";
import es from "./es";
import it from "./it";
import pt from "./pt";
import nl from "./nl";

const DICTS: Record<Locale, Dict> = { en, fr, de, es, it, pt, nl };

export const getDictionary = (lang: Locale): Dict => DICTS[lang] ?? en;
