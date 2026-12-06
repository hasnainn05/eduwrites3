import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Terms of Service | EduWrites Legal Agreement",
  description:
    "EduWrites Terms of Service: ordering and pricing, writer preferences, delivery, free revisions, our 100% human-written guarantee, and cancellation refunds (90% within 3 days, 50% after).",
  keywords: ["terms of service", "legal agreement", "usage terms"],
  alternates: {
    canonical: "https://eduwrites.com/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Terms of Service | EduWrites",
    description: "Read EduWrites Terms of Service and legal agreement",
    url: "https://eduwrites.com/terms",
    type: "website",
  },
};

export default function TermsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
