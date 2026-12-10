import type { Metadata, Viewport } from "next";
import { ToastContainer } from "react-toastify";
import AdminShell from "@/components/admin/AdminShell";
import { inter, newsreader } from "../fonts";
import StaleReload from "@/components/StaleReload";
import "../globals.css";

export const metadata: Metadata = {
  title: "Admin | EduWrites",
  robots: { index: false, follow: false },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b1020" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body className={inter.className} suppressHydrationWarning>
        <StaleReload />
        <ToastContainer />
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
