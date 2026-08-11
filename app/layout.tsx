import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Afghanistan GKS Master's Scholarship | GKS Info",
  description:
    "See GKS Master's eligibility, allowance, and language-year details for Afghanistan applicants — everything before you apply, in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <header className="sticky top-0 z-10 border-b border-blue-100 bg-white/95 backdrop-blur">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-semibold text-blue-800">
              GKS Info
            </Link>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-blue-700">
              <Link href="/phd" className="hover:text-blue-900">
                PhD Info
              </Link>
              <Link href="/masters" className="hover:text-blue-900">
                Master&apos;s Degree Info
              </Link>
              <Link href="/bachelors" className="hover:text-blue-900">
                Bachelor&apos;s Degree Info
              </Link>
              <Link href="/life-in-korea" className="hover:text-blue-900">
                Life in Korea Info
              </Link>
            </div>
          </nav>
        </header>

        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-800">
          This website was built for training purposes only. The content is
          not verified and may not be accurate &mdash; do not rely on it for
          actual GKS applications.
        </div>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-blue-100 bg-blue-50 px-4 py-4 text-xs text-slate-500">
          <div className="mx-auto flex max-w-4xl flex-col-reverse items-center gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>Designed by Saif Saif</span>
            <span className="text-center sm:text-right">
              This is an unofficial, independent guide and is not affiliated
              with NIIED or the Korean government. Last updated August 2026.
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
