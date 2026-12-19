import Link from "next/link";
import LegalPage, { LegalList, type LegalSection } from "@/components/LegalPage";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const UPDATED = "6 December 2026";

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    body: (
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) apply to everyone who uses the EduWrites website and services. By
        creating an account or placing an order, you agree to these Terms and to our{" "}
        <Link href="/privacy" className="font-medium text-ink underline underline-offset-2">
          Privacy Policy
        </Link>
        . If you do not agree, please do not use our services. We may update these Terms from time to time; the version
        in force when you place an order applies to that order.
      </p>
    ),
  },
  {
    id: "services",
    title: "Our services",
    body: (
      <>
        <p>
          EduWrites provides custom academic writing, editing and proofreading. We write essays, assignments, research
          proposals, reports, research papers (including papers for journal publication), case studies, literature
          reviews, articles, and full theses and dissertations or individual chapters. We work in English, French,
          German, Spanish, Italian, Portuguese, Dutch and other languages on request.
        </p>
        <p>
          Every order is handled by a qualified subject expert and is checked for quality and originality before
          delivery.
        </p>
      </>
    ),
  },
  {
    id: "human-written",
    title: "100% human-written guarantee",
    body: (
      <p>
        Every paper we deliver is written by a real person. We do not use AI tools to generate the content of your
        paper. If you have a concern about the originality of a delivered paper, contact us and we will investigate and
        revise it free of charge.
      </p>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <LegalList
        items={[
          "You need an EduWrites account to place an order. You can sign up with your email and a password, or with Google.",
          "Please give accurate information and keep your login details private. You are responsible for activity on your account.",
          "You must be old enough to enter a binding agreement in your country, or have permission from a parent or guardian.",
        ]}
      />
    ),
  },
  {
    id: "orders",
    title: "Placing an order and pricing",
    body: (
      <>
        <p>
          The price of an order is calculated from the type of work, the academic level, the number of pages and line
          spacing, the deadline and your writer preference. The price shown on the order form is the price you pay.
        </p>
        <p>Writer preference affects the price as follows:</p>
        <LegalList
          items={[
            <>
              <strong>Best available</strong> — the next qualified expert in your subject, at the standard price.
            </>,
            <>
              <strong>Premium</strong> — a highly rated writer, at the standard price plus 30%.
            </>,
            <>
              <strong>Top 10</strong> — one of our top-ranked writers, at the standard price plus 50%.
            </>,
          ]}
        />
        <p>
          Please include everything your writer needs — topic, instructions, number of references, citation style and
          any files — when you place the order. Changes to the brief after work has started may affect the deadline or
          the price.
        </p>
      </>
    ),
  },
  {
    id: "payment",
    title: "Payment",
    body: (
      <LegalList
        items={[
          "Payment is made in full when you place your order, before work begins.",
          "Once your payment is confirmed, your order moves to “In progress” and is assigned to a writer.",
          "Prices are in US dollars unless shown otherwise. Your bank may charge currency conversion fees.",
          "Discounts and promotional codes cannot be combined unless we say otherwise.",
        ]}
      />
    ),
  },
  {
    id: "delivery",
    title: "Deadlines and delivery",
    body: (
      <LegalList
        items={[
          "We deliver your work by the deadline you choose. Your profile shows a live countdown for every order in progress.",
          "Finished files are uploaded to your EduWrites profile, where you can download them at any time.",
          "If we expect a delay, we will tell you as early as possible.",
          "Events outside our reasonable control (for example, major outages or natural disasters) may affect deadlines.",
        ]}
      />
    ),
  },
  {
    id: "revisions",
    title: "Revisions",
    body: (
      <LegalList
        items={[
          "Revisions are free and unlimited as long as they relate to your original instructions.",
          "Please request revisions within 14 days of delivery.",
          "Requests that add new instructions or change the scope of the order may need extra time or an additional fee, which we will agree with you first.",
        ]}
      />
    ),
  },
  {
    id: "cancellation",
    title: "Cancellation and refunds",
    body: (
      <>
        <p>
          You can cancel an order that has not yet been delivered. The refund depends on how long after payment you
          cancel:
        </p>
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-start text-sm">
            <thead className="bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">When you cancel</th>
                <th className="px-4 py-3 font-semibold">Refund</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              <tr>
                <td className="px-4 py-3">Within 3 days (72 hours) of payment</td>
                <td className="px-4 py-3 font-semibold text-ink">90% of the amount paid</td>
              </tr>
              <tr>
                <td className="px-4 py-3">More than 3 days after payment</td>
                <td className="px-4 py-3 font-semibold text-ink">50% of the amount paid</td>
              </tr>
            </tbody>
          </table>
        </div>
        <LegalList
          items={[
            <>
              To cancel, contact us on WhatsApp ({WHATSAPP_DISPLAY}) or at info@eduwrites.com with your order number.
            </>,
            "Once an order has been completed and delivered, it can no longer be cancelled — instead, we revise it free of charge until it matches your instructions.",
            "If we miss your deadline or cannot deliver your order, you can choose a full refund or more time.",
            "Approved refunds are sent to your original payment method within 3–7 working days.",
          ]}
        />
      </>
    ),
  },
  {
    id: "ownership",
    title: "Ownership of your paper",
    body: (
      <p>
        Once your order is paid in full, the delivered work belongs to you. We do not resell, republish or share it. The
        EduWrites website, brand and content remain our property and may not be copied without permission.
      </p>
    ),
  },
  {
    id: "academic-integrity",
    title: "Academic integrity and acceptable use",
    body: (
      <>
        <p>
          Our work is intended to help you learn — as a model answer, a research aid or a source of ideas, cited
          appropriately. You are responsible for using it in line with your institution&apos;s rules.
        </p>
        <p>You agree not to:</p>
        <LegalList
          items={[
            "give false information or use someone else's account;",
            "upload unlawful, offensive or infringing material;",
            "harass or abuse our staff or writers;",
            "try to access our systems without permission; or",
            "resell or redistribute our work.",
          ]}
        />
        <p>We may suspend or close accounts that break these rules.</p>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    body: (
      <p>
        Your identity and your orders are confidential. Writers see only what they need to complete your order and never
        your contact details. See our{" "}
        <Link href="/privacy" className="font-medium text-ink underline underline-offset-2">
          Privacy Policy
        </Link>{" "}
        for how we handle your data.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contacting us",
    body: (
      <p>
        WhatsApp is our live-chat channel: message us on {WHATSAPP_DISPLAY} for help with an order, a revision, a
        cancellation or anything else. You can also email info@eduwrites.com.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        We provide our services with reasonable care and skill. To the extent the law allows, our total liability for
        any order is limited to the amount you paid for it, and we are not liable for indirect or consequential losses,
        including grades or academic outcomes. Nothing in these Terms limits rights you have under consumer law that
        cannot be excluded.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These Terms are governed by the laws of England and Wales. If you live elsewhere, you also keep any protections
        your local consumer law gives you.
      </p>
    ),
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated={UPDATED}
      intro={
        <p>
          The rules for using EduWrites — how ordering, payment, delivery, revisions and cancellations work, in plain
          English.
        </p>
      }
      sections={sections}
    />
  );
}
