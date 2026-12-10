import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import LandingPage from "@/components/home/LandingPage";
import { faqSchema } from "@/lib/schema";
import { rich } from "@/lib/i18n/format";
import { pageLang, pageMetadata, type LangParams } from "@/lib/i18n/page";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const { lang, t } = await pageLang(params);
  return pageMetadata(lang, "/", t.meta.homeTitle, t.meta.homeDescription);
}

export default async function Home({ params }: LangParams) {
  const { lang, t } = await pageLang(params);
  return (
    <>
      <SchemaScript schema={faqSchema(t.home.faqs)} />
      <LandingPage
        lang={lang}
        t={t}
        eyebrow={t.home.eyebrow}
        title={rich(t.home.title, "text-ink-soft")}
        intro={t.home.intro}
      />
    </>
  );
}
