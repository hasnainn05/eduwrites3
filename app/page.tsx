import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import LandingPage from "@/components/home/LandingPage";
import { faqSchema } from "@/lib/schema";
import { faqs } from "@/lib/homeContent";

export const metadata: Metadata = {
  title:
    "Academic Writing Services for Every Subject & Level | EduWrites",
  description:
    "EduWrites is an academic writing service providing custom essays, assignments, research papers, theses and dissertations by master's- and PhD-qualified experts — original, fully cited, plagiarism-free and delivered on time, with unlimited revisions.",
  alternates: { canonical: "https://eduwrites.com" },
};

export default function Home() {
  return (
    <>
      <SchemaScript schema={faqSchema(faqs)} />
      <LandingPage
        eyebrow="Academic writing services for every subject and level"
        title={
          <>
            Academic writing services{" "}
            <em className="text-ink-soft">for every subject and level.</em>
          </>
        }
        intro="EduWrites is an academic writing service offering essays, assignments, research papers, theses and dissertations — written from scratch by master's- and PhD-qualified experts, cited in any style, plagiarism-free and delivered on time."
      />
    </>
  );
}
