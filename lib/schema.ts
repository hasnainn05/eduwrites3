// Structured data (JSON-LD) for search engines and AI assistants. Everything
// here must be true and visible on the site: no made-up profiles or ratings.
import { LOCALES, LOCALE_TAGS, SITE_URL, localePath, type Locale } from "@/lib/i18n/config";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const LANGUAGE_TAGS = LOCALES.map((l) => LOCALE_TAGS[l].replace("_", "-"));

/** The business behind the site, in the page's language. */
export const organizationSchema = (lang: Locale, description: string) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "EduWrites",
  url: SITE_URL + localePath(lang, "/"),
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  description,
  email: "info@eduwrites.com",
  telephone: WHATSAPP_DISPLAY,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "info@eduwrites.com",
    telephone: WHATSAPP_DISPLAY,
    availableLanguage: LANGUAGE_TAGS,
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  },
  knowsLanguage: LANGUAGE_TAGS,
  areaServed: "Worldwide",
});

export const websiteSchema = (lang: Locale) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  name: "EduWrites",
  url: SITE_URL + localePath(lang, "/"),
  inLanguage: LOCALE_TAGS[lang].replace("_", "-"),
  publisher: { "@id": ORG_ID },
});

export const serviceSchema = (lang: Locale, name: string, description: string, url: string, includes: string[]) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  url,
  description,
  inLanguage: LOCALE_TAGS[lang].replace("_", "-"),
  provider: { "@id": ORG_ID },
  areaServed: "Worldwide",
  availableLanguage: LANGUAGE_TAGS,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name,
    itemListElement: includes.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item } })),
  },
});

export const breadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const faqSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
});

export const blogPostingSchema = (
  lang: Locale,
  post: { title: string; description: string },
  url: string,
  date: string,
  words: number,
  updated?: string,
) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.description,
  url,
  mainEntityOfPage: url,
  inLanguage: LOCALE_TAGS[lang].replace("_", "-"),
  datePublished: date,
  dateModified: updated ?? date,
  wordCount: words,
  image: `${SITE_URL}/og-image.jpg`,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});

/** The price list (Pricing page): one offer per row, priced per page. */
export const priceListSchema = (
  lang: Locale,
  name: string,
  url: string,
  currency: string,
  rows: Array<{ name: string; price: number; unit?: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  url,
  inLanguage: LOCALE_TAGS[lang].replace("_", "-"),
  provider: { "@id": ORG_ID },
  areaServed: "Worldwide",
  offers: rows.map((r) => ({
    "@type": "Offer",
    name: r.name,
    priceCurrency: currency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: r.price,
      priceCurrency: currency,
      unitText: r.unit ?? "page",
    },
  })),
});

/** A page about the company (About). */
export const aboutPageSchema = (lang: Locale, name: string, description: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name,
  description,
  url,
  inLanguage: LOCALE_TAGS[lang].replace("_", "-"),
  about: { "@id": ORG_ID },
  isPartOf: { "@id": `${SITE_URL}/#website` },
});

/** The blog index: a collection page listing every guide. */
export const blogIndexSchema = (
  lang: Locale,
  name: string,
  description: string,
  url: string,
  posts: Array<{ title: string; url: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name,
  description,
  url,
  inLanguage: LOCALE_TAGS[lang].replace("_", "-"),
  publisher: { "@id": ORG_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: p.url, name: p.title })),
  },
});
