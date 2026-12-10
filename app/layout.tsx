import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import LayoutClient from "./LayoutClient";
import SchemaScript from "@/components/SchemaScript";
import {
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import "./globals.css";
import UserContextProvider from "../context/UserContextProvider";
import { ToastContainer } from "react-toastify";

// Fonts are served from this site (app/fonts) rather than downloaded from
// Google at build time, so builds never fail on a Google Fonts hiccup.
const inter = localFont({
  src: [{ path: "./fonts/inter-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});
const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/newsreader-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/newsreader-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/newsreader-latin-600-italic.woff2", weight: "600", style: "italic" },
  ],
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
