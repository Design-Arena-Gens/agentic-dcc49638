import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "DZD Profit Engine",
  description:
    "Launch a diversified Algerian dinar revenue machine with actionable playbooks, forecasts, and real-time opportunity tracking.",
  metadataBase: new URL("https://agentic-dcc49638.vercel.app"),
  openGraph: {
    title: "DZD Profit Engine",
    description:
      "Plan and execute profitable Algerian dinar revenue streams with automated forecasts and daily action plans.",
    url: "https://agentic-dcc49638.vercel.app",
    siteName: "DZD Profit Engine",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DZD Profit Engine",
    description:
      "Diversified income dashboards, automated pricing intelligence, and daily launch plans for Algeria-focused operators.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50`}
      >
        {children}
      </body>
    </html>
  );
}
