// TEMPORARY DEMO MODE
// ===================
// While this is `true`, the Log in button opens the profile straight away
// and the admin panel opens without a password, so the pages can be shown
// without a real account. This BYPASSES ALL LOGIN SECURITY on the client.
//
// Set it back to `false` (or delete this file and its imports) before the
// site goes live. The server APIs still require a real login; this only
// changes what the browser lets you open.

export const DEMO_BYPASS_AUTH = true;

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
