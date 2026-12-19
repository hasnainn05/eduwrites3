import Link from "next/link";
import LegalPage, { LegalList, type LegalSection } from "@/components/LegalPage";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const UPDATED = "19 December 2026";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        EduWrites (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides academic writing, editing and proofreading services
        through eduwrites.com. This policy explains what personal information we collect, why we collect it, who we
        share it with and the choices you have.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>
          <strong>Your account</strong>
        </p>
        <LegalList
          items={[
            "Your name and email address.",
            "Your password, which we store only in encrypted (hashed) form — we can never see it.",
            "If you sign in with Google or Facebook, the name and email address they share with us.",
          ]}
        />
        <p>
          <strong>Your orders</strong>
        </p>
        <LegalList
          items={[
            "Order details: type of paper, subject, academic level, language, length, deadline, topic, instructions, number of references, citation style and writer preference.",
            "Files you upload with your order (for example, a rubric or lecture notes) and the finished files we deliver to you.",
            "The price, order status and order history.",
          ]}
        />
        <p>
          <strong>When you contact us</strong>
        </p>
        <LegalList
          items={[
            "If you message us on WhatsApp, we receive your phone number, your WhatsApp name and the messages and files you send.",
            "If you email us, we receive your email address and your message.",
          ]}
        />
        <p>
          <strong>Payments</strong>
        </p>
        <p>
          Card and payment details are handled by our payment provider. We do not store your full card number on our
          servers; we keep only a record of the payment (amount, date, status).
        </p>
        <p>
          <strong>Technical information</strong>
        </p>
        <p>
          Our hosting provider records basic technical logs (such as IP address, browser type and the pages requested)
          to keep the site secure and working. We do not use advertising or analytics trackers.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <LegalList
        items={[
          "To create and manage your account and let you sign in.",
          "To price, process and deliver your orders, and show their status, countdown and files in your profile.",
          "To assign your order to a suitable writer.",
          "To take payments and issue refunds under our cancellation policy.",
          "To answer your questions on WhatsApp or email and to send you updates about your orders.",
          "To prevent fraud and keep our services secure.",
          "To meet our legal and accounting obligations.",
        ]}
      />
    ),
  },
  {
    id: "writers",
    title: "What our writers see",
    body: (
      <p>
        Writers receive only what they need to complete your order — the brief, instructions and any files you uploaded.
        They do not receive your name, email address or phone number, and they never contact you directly.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share information with",
    body: (
      <>
        <p>We never sell your personal information. We share it only with:</p>
        <LegalList
          items={[
            "the writer or editor working on your order (the brief and files only, as above);",
            "service providers that run our website for us — website hosting, our database, secure file storage, Google sign-in and our payment provider — who may use it only to provide their service to us;",
            "WhatsApp (Meta), when you choose to message us there, under WhatsApp's own privacy policy; and",
            "Meta, for measuring our ads, only if you accept cookies (see Cookies below);",
            "authorities, if the law requires it.",
          ]}
        />
        <p>
          Some of these providers may store data outside your country. Where they do, we rely on appropriate safeguards
          required by data-protection law.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <>
        <p>
          We use one essential cookie to keep you signed in. It is needed for your account and orders to work, so it
          cannot be switched off. We may also store your unsent order details and your cookie choice in your browser.
        </p>
        <p>
          With your consent only, we use the Meta Pixel (by Meta Platforms Ireland) to measure how our Facebook and
          Instagram ads perform. It sets Meta cookies and tells Meta which pages you visit and when you sign up or pay
          for an order. When you pay for an order placed with this consent, we also send Meta the purchase amount
          and a scrambled (hashed) copy of your email address, so the purchase is counted once. If you refuse, none of
          this happens. You can change your choice at any time with &quot;Cookie settings&quot; at the bottom of every
          page.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep your information",
    body: (
      <LegalList
        items={[
          "Account and order records: for as long as your account is open, and afterwards for as long as we need them for accounting, tax or legal reasons.",
          "Uploaded and delivered files: while your account is open so you can download them, unless you ask us to delete them sooner.",
          "WhatsApp and email conversations: for as long as needed to support your orders.",
        ]}
      />
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We use encrypted connections (HTTPS), store passwords only in hashed form, restrict access to order data to the
        people who need it and keep files in secure storage. No system is completely secure, but we work to protect your
        information and will tell you if a breach affects you where the law requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Depending on where you live, you can ask us to:</p>
        <LegalList
          items={[
            "give you a copy of the personal information we hold about you;",
            "correct information that is wrong;",
            "delete your account and information (unless we must keep it by law);",
            "restrict or object to how we use it; or",
            "send your information to you or another provider in a portable format.",
          ]}
        />
        <p>
          To make a request, contact us on WhatsApp ({WHATSAPP_DISPLAY}) or at info@eduwrites.com. You can also complain
          to your local data-protection authority.
        </p>
      </>
    ),
  },
  {
    id: "data-deletion",
    title: "Deleting your data",
    body: (
      <>
        <p>
          You can ask us to delete your EduWrites account and the personal information linked to it at any time,
          including if you signed in with Google or Facebook:
        </p>
        <LegalList
          items={[
            "Email info@eduwrites.com from the address on your account, or message us on WhatsApp (" + WHATSAPP_DISPLAY + "), with the subject \u201cDelete my data\u201d.",
            "We confirm the request and delete your account, orders, uploaded and delivered files within 30 days, except records we must keep by law (for example, payment and tax records).",
            "If you signed in with Facebook, you can also remove EduWrites in Facebook: Settings & privacy \u2192 Settings \u2192 Apps and websites \u2192 EduWrites \u2192 Remove. This stops Facebook sharing your information with us; email us as above to delete what we already hold.",
          ]}
        />
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our services are intended for students old enough to agree to our{" "}
        <Link href="/terms" className="font-medium text-ink underline underline-offset-2">
          Terms of Service
        </Link>
        . If you are younger, please use EduWrites only with permission from a parent or guardian.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy when our services change. The date at the top shows when it was last updated. If we
        make significant changes, we will tell you on the website or by email.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated={UPDATED}
      intro={
        <p>
          What we collect, why, and how we keep it safe. We only collect what we need to deliver your orders, and we
          never sell your data.
        </p>
      }
      sections={sections}
    />
  );
}
