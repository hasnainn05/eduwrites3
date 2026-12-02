import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import LayoutClient from "./LayoutClient";
import SchemaScript from "@/components/SchemaScript";
import {
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import "./globals.css";
import UserContextProvider from "../context/UserContextProvider";
import { ToastContainer } from "react-toastify";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Academic Writing Services | EduWrites - Essays, Theses, Dissertations",
  description:
    "Professional academic writing services. PhD experts write essays, research papers, theses & dissertations. 100% original, plagiarism-free. Fast delivery, unlimited revisions.",
  keywords: [
    "essay writing service",
    "academic writing help",
    "research paper writing",
    "thesis writing service",
    "dissertation writing",
    "professional writers",
    "plagiarism-free essays",
  ],
  metadataBase: new URL("https://eduwrites.com"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Academic Writing Services | EduWrites",
    description:
      "Professional academic writing for essays, research papers, theses, and dissertations. 50,000+ satisfied students.",
    type: "website",
    url: "https://eduwrites.com",
    siteName: "EduWrites",
    locale: "en_US",
    images: [
      { url: "/og-image.jpg", width: 1200, height: 630, alt: "EduWrites" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
    title: "EduWrites - Academic Writing Services",
    description:
      "Professional academic writing help for students. Essays, theses, dissertations, research papers.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#13254a",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} overflow-x-hidden`}
    >
      <head>
        {/* JSON-LD Schema Markup for SEO */}
        <SchemaScript schema={organizationSchema} />
        <SchemaScript schema={websiteSchema} />
      </head>
      <body
        className={`${inter.className} overflow-x-hidden`}
        suppressHydrationWarning
      >
        <ToastContainer />
        <UserContextProvider>
          <LayoutClient>
            {children}
          </LayoutClient>
        </UserContextProvider>
      </body>
    </html>
  );
}
