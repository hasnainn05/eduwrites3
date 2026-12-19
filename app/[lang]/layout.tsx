import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { ToastContainer } from "react-toastify";
import LayoutClient from "@/components/LayoutClient";
import SchemaScript from "@/components/SchemaScript";
import UserContextProvider from "@/context/UserContextProvider";
import { I18nProvider } from "@/components/i18n/I18n";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { LOCALES, LOCALE_TAGS, SITE_URL, isLocale, languageAlternates, localeDir } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { clientDict } from "@/lib/i18n/clientDict";
import { inter, newsreader } from "../fonts";
import StaleReload from "@/components/StaleReload";
import "../globals.css";

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const m = getDictionary(lang).meta;
  return {
    title: m.homeTitle,
    description: m.homeDescription,
    metadataBase: new URL(SITE_URL),
    alternates: languageAlternates(lang, "/"),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.png", type: "image/png", sizes: "192x192" },
      ],
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      title: m.homeTitle,
      description: m.homeDescription,
      type: "website",
      url: SITE_URL,
      siteName: "EduWrites",
      locale: LOCALE_TAGS[lang],
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "EduWrites" }],
    },
    twitter: { card: "summary_large_image", images: ["/og-image.jpg"], title: m.homeTitle, description: m.homeDescription },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#13254a",
  colorScheme: "light",
};

export default async function SiteLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} dir={localeDir(lang)} className={`${inter.variable} ${newsreader.variable} overflow-x-clip`}>
      <head>
        <SchemaScript schema={organizationSchema(lang, getDictionary(lang).meta.homeDescription)} />
        <SchemaScript schema={websiteSchema(lang)} />
      </head>
      <body className="site overflow-x-clip font-sans" suppressHydrationWarning>
        <ToastContainer />
        <StaleReload />
        <I18nProvider lang={lang} dict={clientDict(getDictionary(lang))}>
          <UserContextProvider>
            <LayoutClient>{children}</LayoutClient>
          </UserContextProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
