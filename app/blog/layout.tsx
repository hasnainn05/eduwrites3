import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Academic Writing Blog | Tips, Guides & Study Advice | EduWrites",
  description:
    "Practical guides on essay structure, research methods, citation styles and thesis writing from EduWrites' academic writers.",
  alternates: { canonical: "https://eduwrites.com/blog" },
  openGraph: {
    title: "Academic Writing Blog | EduWrites",
    description:
      "Guides on essays, research, citations and dissertations from experienced academic writers.",
    url: "https://eduwrites.com/blog",
    type: "website",
  },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
