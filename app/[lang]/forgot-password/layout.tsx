import type { Metadata } from "next";
import { pageLang, pageMetadata, type LangParams } from "@/lib/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return pageMetadata(lang, "/forgot-password", t.meta.forgotTitle, t.meta.loginDescription, { index: false });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
