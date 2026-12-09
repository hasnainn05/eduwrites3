// DEMO MODE (previews only)
// =========================
// On previews without a database (e.g. Vercel), the Log in button opens the
// profile straight away and the admin panel opens without a password, with
// sample data, so the design can be reviewed. This only changes what the
// browser shows; the server APIs always require a real login.
//
// The live Cloudflare site is built with NEXT_PUBLIC_DEMO_MODE=false, which
// turns all of this off.

export const DEMO_BYPASS_AUTH = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

export const DEMO_USER = {
  _id: "demo-user",
  name: "Demo Student",
  email: "demo@eduwrites.com",
  role: "user",
  createdAt: new Date().toISOString(),
};

export const DEMO_ADMIN = {
  _id: "demo-admin",
  name: "Demo Admin",
  email: "admin@eduwrites.com",
  role: "admin",
  createdAt: new Date().toISOString(),
};

/** Sample orders shown on the profile in demo mode, so the design can be reviewed. */
export function demoOrders() {
  const now = Date.now();
  const h = 3_600_000;
  const iso = (offsetHours: number) => new Date(now + offsetHours * h).toISOString();
  return [
    {
      _id: "demo0000000000000001a7f3",
      service: "dissertation",
      paperType: "Dissertation: Literature review",
      academicLevel: "masters",
      subject: "Psychology",
      wordCount: 3300,
      status: "in-progress" as const,
      budget: 198.0,
      deadline: iso(2 * 24 + 7),
      createdAt: iso(-3 * 24),
      deliverables: [],
    },
    {
      _id: "demo0000000000000002b9c1",
      service: "essay",
      paperType: "Essay",
      academicLevel: "undergraduate",
      subject: "Business & Management",
      wordCount: 1100,
      status: "in-progress" as const,
      budget: 60.5,
      deadline: iso(5 * 24 + 3),
      createdAt: iso(-2),
      deliverables: [],
    },
    {
      _id: "demo0000000000000003c4d8",
      service: "research",
      paperType: "Research paper",
      academicLevel: "undergraduate",
      subject: "Nursing & Healthcare",
      wordCount: 2200,
      status: "completed" as const,
      budget: 121.0,
      deadline: iso(-6 * 24),
      createdAt: iso(-14 * 24),
      deliverables: [
        { url: "#", filename: "Research-paper-final.docx", uploadedAt: iso(-6 * 24 - 5) },
        { url: "#", filename: "Plagiarism-report.pdf", uploadedAt: iso(-6 * 24 - 5) },
      ],
    },
    {
      _id: "demo0000000000000004e2f6",
      service: "assignment",
      paperType: "Case study",
      academicLevel: "masters",
      subject: "Law",
      wordCount: 1650,
      status: "completed" as const,
      budget: 108.9,
      deadline: iso(-20 * 24),
      createdAt: iso(-27 * 24),
      deliverables: [{ url: "#", filename: "Case-study-contract-law.docx", uploadedAt: iso(-20 * 24 - 9) }],
    },
  ];
}
