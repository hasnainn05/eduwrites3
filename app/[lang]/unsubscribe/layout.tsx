import type { Metadata } from "next";
import { pageLang, pageMetadata, type LangParams } from "@/lib/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return pageMetadata(lang, "/unsubscribe", t.meta.unsubscribeTitle, t.unsubscribe.intro.replace(" {email}", ""), { index: false });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
