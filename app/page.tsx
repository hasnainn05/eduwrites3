import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import LandingPage from "@/components/home/LandingPage";
import { faqSchema } from "@/lib/schema";
import { faqs } from "@/lib/homeContent";

export const metadata: Metadata = {
  title:
    "Academic Writing Services | EduWrites - Essays, Theses, Dissertations",
  description:
    "Essays, research papers, theses and dissertations written by subject specialists with master's and PhD degrees. Original, properly cited, delivered on time, with unlimited revisions.",
  alternates: { canonical: "https://eduwrites.com" },
};

export default function Home() {
  return (
    <>
      <SchemaScript schema={faqSchema(faqs)} />
      <LandingPage
        eyebrow="Academic writing and editing by subject specialists"
        title={
          <>
            Research-grade writing,{" "}
            <em className="text-ink-soft">by people who&apos;ve earned the degree.</em>
          </>
        }
        intro="Essays, research papers, theses and dissertations written by writers with master's and PhD degrees in your field. Every paper is original, cited in your style, and revised until it's right."
      />
    </>
  );
}
