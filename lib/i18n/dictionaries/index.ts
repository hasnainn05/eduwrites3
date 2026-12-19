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
import ar from "./ar";
import zh from "./zh";
import ru from "./ru";
import tr from "./tr";
import pl from "./pl";
import id from "./id";
import sv from "./sv";

const DICTS: Record<Locale, Dict> = { en, fr, de, es, it, pt, nl, ar, zh, ru, tr, pl, id, sv };

export const getDictionary = (lang: Locale): Dict => DICTS[lang] ?? en;
