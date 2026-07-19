import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Stadium – AI-Powered Stadium Intelligence | FIFA World Cup 2026",
  description:
    "Stadium is the GenAI-powered platform that transforms stadium operations and elevates the experience for fans, volunteers, and organizers during FIFA World Cup 2026.",
  keywords: [
    "FIFA World Cup 2026",
    "Stadium AI",
    "Fan Experience",
    "Stadium Intelligence",
    "Stadium",
  ],
  openGraph: {
    title: "Stadium – FIFA World Cup 2026",
    description:
      "One AI. Every Fan. Every Match. Every Decision. AI-powered stadium intelligence platform.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
