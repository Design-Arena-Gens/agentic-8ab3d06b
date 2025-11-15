import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "dorksense",
  description:
    "dorksense is a neobrutalist playground of radical ideas, high-voltage colors, and audio-visual storytelling crafted to delight misfit creatives.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="relative min-h-screen font-body text-base md:text-lg">
        <div className="noise-layer" aria-hidden="true" />
        <div className="fixed inset-0 -z-10 bg-noise opacity-40" />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}

