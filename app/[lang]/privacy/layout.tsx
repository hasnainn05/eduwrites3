import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | EduWrites - Your Data Protection",
  description:
    "EduWrites Privacy Policy: what personal data we collect for your account and orders, why, who we share it with, the one essential cookie we use, and your rights. We never sell your data.",
  keywords: ["privacy policy", "data protection", "confidentiality"],
  alternates: {
    canonical: "https://eduwrites.com/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy | EduWrites",
    description: "Learn how EduWrites protects your personal data",
    url: "https://eduwrites.com/privacy",
    type: "website",
  },
};

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
