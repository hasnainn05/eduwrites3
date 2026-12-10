import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SchemaScript from "@/components/SchemaScript";
import LandingPage from "@/components/home/LandingPage";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { SERVICES, getService } from "@/lib/services";
import { LOCALES, SITE_URL, localePath } from "@/lib/i18n/config";
import { pageLang, pageMetadata } from "@/lib/i18n/page";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => SERVICES.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await pageLang(params);
  const text = t.services[slug];
  if (!getService(slug) || !text) return {};
  return pageMetadata(lang, `/services/${slug}`, text.metaTitle, text.metaDescription);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const { lang, t } = await pageLang(params);
  const service = getService(slug);
  const text = t.services[slug];
  const content = t.serviceContent[slug];
  if (!service || !text || !content) notFound();

  const url = SITE_URL + localePath(lang, `/services/${slug}`);
  return (
    <>
      <SchemaScript schema={serviceSchema(lang, text.h1, content.summary, url, content.includes)} />
      <SchemaScript schema={faqSchema([...content.faqs, ...t.home.faqs])} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: t.home.breadcrumbHome, url: SITE_URL + localePath(lang, "/") },
          { name: text.name, url },
        ])}
      />
      <LandingPage
        lang={lang}
        t={t}
        eyebrow={text.name}
        title={text.h1}
        intro={text.intro}
        calculator={service.order}
        service={service}
        detail={content}
      />
    </>
  );
}
