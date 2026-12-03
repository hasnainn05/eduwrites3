import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SchemaScript from "@/components/SchemaScript";
import LandingPage from "@/components/home/LandingPage";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { SERVICES, getService } from "@/lib/services";

const BASE_URL = "https://eduwrites.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const url = `${BASE_URL}/services/${slug}`;
  const title = `${service.h1} by Subject Experts | EduWrites`;
  return {
    title,
    description: service.intro,
    alternates: { canonical: url },
    openGraph: { title, description: service.intro, url, type: "website" },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <SchemaScript schema={serviceSchema(slug, service.h1, service.intro)} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          { name: service.name, url: `${BASE_URL}/services/${slug}` },
        ])}
      />
      <LandingPage
        eyebrow={service.name}
        title={service.h1}
        intro={service.intro}
        calculator={service.order}
        service={service}
      />
    </>
  );
}
