import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ParetoTech — English for Developers & Designers",
  description:
    "Master the most impactful English technical vocabulary — Pareto's 80/20 rule applied to software, UI/UX and error-log language for developers and designers.",
  keywords: [
    "technical english",
    "developer vocabulary",
    "UI UX english",
    "programming words",
    "pareto 80 20",
  ],
  openGraph: {
    title: "ParetoTech Vocabulary",
    description:
      "Learn the 20% of English tech words that appear in 80% of your daily dev life.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full bg-[#0d0f17] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
