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
  title: "SKAMCS | Intelligent Knowledge Command Center",
  description:
    "SKAMCS unifies strategic knowledge, automation, and mission-critical collaboration into a single adaptive operations platform.",
  keywords: [
    "SKAMCS",
    "knowledge management",
    "automation platform",
    "mission control",
    "operations intelligence",
  ],
  openGraph: {
    title: "SKAMCS | Intelligent Knowledge Command Center",
    description:
      "Strategize, coordinate, and execute with a unified intelligence platform for modern operations teams.",
    url: "https://agentic-28bfd755.vercel.app",
    siteName: "SKAMCS Platform",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SKAMCS | Intelligent Knowledge Command Center",
    description:
      "Strategize, coordinate, and execute with a unified intelligence platform for modern operations teams.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
