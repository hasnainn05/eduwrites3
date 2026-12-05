// Content for the home page. Kept separate from the markup so copy can be
// edited without touching layout code.

export const stats = [
  { value: "50,000+", label: "students helped" },
  { value: "4.9 / 5", label: "from 15,000+ reviews" },
  { value: "98%", label: "satisfaction rate" },
];

export const steps = [
  {
    title: "Send your brief",
    description:
      "Tell us the topic, length and deadline, and upload your rubric, readings or tutor notes.",
  },
  {
    title: "Meet your writer",
    description:
      "We match a specialist in your field. You can message them directly while they work.",
  },
  {
    title: "Review and approve",
    description:
      "Get your paper before the deadline and request revisions free of charge until it's right.",
  },
];

export const guarantees = [
  {
    title: "Qualified writers",
    description:
      "Every writer holds a master's or PhD and writes only in their own field.",
  },
  {
    title: "Original work",
    description:
      "Written from scratch and checked with plagiarism software before delivery.",
  },
  {
    title: "On-time delivery",
    description:
      "Deadlines from 24 hours to several weeks, and we deliver before yours.",
  },
  {
    title: "Unlimited revisions",
    description:
      "Ask for changes until the paper matches your brief, at no extra cost.",
  },
  {
    title: "Strict confidentiality",
    description:
      "Your details and your paper are never shared with anyone, including your writer.",
  },
  {
    title: "Support around the clock",
    description:
      "Chat with us live on WhatsApp, or email us, at any hour, any day.",
  },
];

export const levels = ["High school", "Undergraduate", "Master's", "PhD", "Professional"];

// Our top 10 writers, featured on the home page. All hold a PhD and are
// active researchers; together they cover every field we write in.
export const writers = [
  {
    name: "Dr. Eleanor W.",
    bio: "Former university lecturer who has published on machine learning; writes clear, well-tested technical papers and code-heavy reports.",
    degree: "PhD, Computer Science",
    rating: 4.9,
    orders: 3412,
    subjects: ["Computer Science", "IT & Technology", "Data Science"],
  },
  {
    name: "Dr. Marcus H.",
    bio: "Strategy consultant and MBA tutor who turns case studies and business plans into sharp, evidence-based arguments.",
    degree: "PhD, Business Administration",
    rating: 4.9,
    orders: 5108,
    subjects: ["Business", "Management", "Marketing"],
  },
  {
    name: "Dr. Priya R.",
    bio: "Researcher in financial markets, at home with econometrics, financial modelling and data-driven dissertations.",
    degree: "PhD, Finance & Economics",
    rating: 4.8,
    orders: 4276,
    subjects: ["Finance", "Economics", "Accounting", "Statistics"],
  },
  {
    name: "Dr. Tomasz K.",
    bio: "Chartered engineer and published researcher who writes rigorous lab reports, design projects and engineering theses.",
    degree: "PhD, Mechanical Engineering",
    rating: 4.9,
    orders: 2983,
    subjects: ["Engineering", "Mathematics", "Physics"],
  },
  {
    name: "Dr. Amara O.",
    bio: "Registered nurse turned public-health researcher; writes care plans, reflective essays and evidence-based nursing papers.",
    degree: "PhD, Nursing & Public Health",
    rating: 5.0,
    orders: 6031,
    subjects: ["Nursing", "Medicine & Healthcare", "Public Health"],
  },
  {
    name: "Dr. James L.",
    bio: "Legal scholar who writes precise case analyses, problem questions and law dissertations cited in OSCOLA.",
    degree: "PhD, Law",
    rating: 4.8,
    orders: 3790,
    subjects: ["Law", "Legal Studies", "Criminology"],
  },
  {
    name: "Dr. Sofia M.",
    bio: "Clinical psychologist and researcher skilled in literature reviews, research methods and APA-perfect papers.",
    degree: "PhD, Clinical Psychology",
    rating: 4.9,
    orders: 4655,
    subjects: ["Psychology", "Sociology", "Social Work"],
  },
  {
    name: "Dr. Henrik B.",
    bio: "Environmental scientist who has worked on field research projects; strong on lab data, sustainability and policy.",
    degree: "PhD, Environmental Science",
    rating: 4.8,
    orders: 2417,
    subjects: ["Environmental Science", "Chemistry", "Geography", "Agriculture"],
  },
  {
    name: "Dr. Rahul S.",
    bio: "Biomedical researcher with lab and clinical-trial experience; writes precise medical, pharmacology and life-science papers.",
    degree: "PhD, Biomedical Sciences",
    rating: 4.9,
    orders: 5562,
    subjects: ["Medicine", "Pharmacology", "Biology", "Biochemistry"],
  },
  {
    name: "Dr. Lucas F.",
    bio: "Political scientist and education researcher who writes well-argued essays on policy, international relations and history.",
    degree: "PhD, Political Science",
    rating: 4.8,
    orders: 2864,
    subjects: ["Political Science", "International Relations", "History", "Education"],
  },
];

export const writerStats = [
  { label: "PhD-qualified", value: "100%" },
  { label: "Years of experience", value: "10+" },
  { label: "Success rate", value: "98%" },
];

export const fields = [
  "Computer Science & IT",
  "Business & Finance",
  "Engineering",
  "Medicine & Healthcare",
  "Law & Legal Studies",
  "Psychology & Social Sciences",
  "Environmental Science",
  "Humanities & Literature",
  "Arts & Design",
];

export const citationStyles = ["APA", "MLA", "Harvard", "Chicago", "IEEE", "OSCOLA"];

export const languages = [
  "English (US)",
  "English (UK)",
  "French",
  "German",
  "Italian",
  "Dutch",
];

// Customer reviews shown on the home page and every service page.
// Add real reviews here (name, what they ordered, rating, their words).
// `service` is a slug from lib/services.ts; a service page shows its own
// reviews first.
export const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Master's student",
    paper: "Dissertation",
    service: "dissertation",
    rating: 5,
    content:
      "The dissertation support was exceptional. My writer understood the academic standards my department expects and the structure finally made sense.",
  },
  {
    name: "Jamie Rodriguez",
    role: "Graduate student",
    paper: "Thesis",
    service: "thesis",
    rating: 5,
    content:
      "Outstanding thesis help. The team understood my research question immediately and the literature review was thorough and well cited.",
  },
  {
    name: "Emily Watson",
    role: "College student",
    paper: "Essay",
    service: "essay",
    rating: 5,
    content:
      "Quick turnaround, professional quality and a support team that actually replies. It helped me keep my GPA up during a hard semester.",
  },
  {
    name: "David Kumar",
    role: "PhD researcher",
    paper: "Research paper",
    service: "research",
    rating: 5,
    content:
      "My writer clearly knew my field. Working with them on the research paper felt like collaborating with a colleague.",
  },
  {
    name: "Olivia Bennett",
    role: "Undergraduate student",
    paper: "Assignment",
    service: "assignment",
    rating: 5,
    content:
      "I was drowning in deadlines and they turned my assignment around in two days. Clear structure and exactly what the brief asked for.",
  },
  {
    name: "Mohammed Al-Farsi",
    role: "Master's student",
    paper: "Case study",
    service: "assignment",
    rating: 5,
    content:
      "The case study analysis was sharp and well referenced. My professor singled it out as one of the strongest in the cohort.",
  },
  {
    name: "Chloe Martin",
    role: "College student",
    paper: "Essay",
    service: "essay",
    rating: 4,
    content:
      "Really solid essay and a fair price. Needed one small revision and the team sorted it the same day without any fuss.",
  },
  {
    name: "Liam O'Connor",
    role: "PhD candidate",
    paper: "Literature review",
    service: "research",
    rating: 5,
    content:
      "The literature review saved me weeks. Sources were current, relevant and synthesised far better than my own first draft.",
  },
  {
    name: "Aisha Khan",
    role: "Graduate student",
    paper: "Dissertation",
    service: "dissertation",
    rating: 5,
    content:
      "Supportive from the proposal right through to the final chapter. The methodology section finally held together properly.",
  },
  {
    name: "Noah Williams",
    role: "Undergraduate student",
    paper: "Report",
    service: "assignment",
    rating: 5,
    content:
      "Professional lab report with every section where it should be. The data analysis was explained so clearly I actually learned from it.",
  },
  {
    name: "Sofia Rossi",
    role: "Master's student",
    paper: "Thesis",
    service: "thesis",
    rating: 5,
    content:
      "My thesis writer was patient with every round of feedback. The argument is tighter now than I could ever have made it alone.",
  },
  {
    name: "Ethan Clark",
    role: "College student",
    paper: "Essay",
    service: "essay",
    rating: 4,
    content:
      "Good writing, delivered ahead of the deadline. Communication through the dashboard was quick and easy the whole way.",
  },
  {
    name: "Priya Nair",
    role: "PhD researcher",
    paper: "Research paper",
    service: "research",
    rating: 5,
    content:
      "They handled a complex quantitative paper with real confidence. The results were presented clearly and the citations were spot on.",
  },
  {
    name: "Lucas Silva",
    role: "Undergraduate student",
    paper: "Assignment",
    service: "assignment",
    rating: 5,
    content:
      "Fair pricing, no hidden fees and a writer who actually read my instructions. I've already placed my second order.",
  },
  {
    name: "Hannah Schmidt",
    role: "Master's student",
    paper: "Proofreading",
    service: "proofreading",
    rating: 5,
    content:
      "Flawless proofreading. They caught inconsistencies I'd missed for weeks and kept my voice intact throughout.",
  },
  {
    name: "Daniel Okafor",
    role: "PhD candidate",
    paper: "Research proposal",
    service: "research",
    rating: 5,
    content:
      "My research proposal was accepted on the first submission. The framing of the research gap was exactly what my committee wanted to see.",
  },
];

export const faqs = [
  {
    question: "Is your work plagiarism-free?",
    answer:
      "Yes. Every paper is written from scratch by your writer and checked with plagiarism detection software before delivery.",
  },
  {
    question: "How long does it take to complete an order?",
    answer:
      "Deadlines range from 24 hours to several weeks depending on length and complexity. Rush orders are available for urgent submissions.",
  },
  {
    question: "Can I request revisions?",
    answer:
      "Yes. Revisions are unlimited and free until the paper matches your original instructions.",
  },
  {
    question: "How do you keep my order confidential?",
    answer:
      "Your personal information and order details are kept strictly confidential and are never shared with anyone.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit and debit cards and secure online payment platforms. All transactions are encrypted.",
  },
  {
    question: "Can you write in different citation styles?",
    answer:
      "Yes. Our writers work in APA, MLA, Chicago, Harvard and other styles. Tell us which one when you order.",
  },
];
