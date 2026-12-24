import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Copy-Paste Text Cleaner & Case Formatter",
  description:
    "Clean broken PDF line breaks, remove extra spaces, and convert text to UPPERCASE, lowercase, Title Case, or Sentence case in 1 click.",
  keywords: [
    "remove line breaks from pdf copy paste",
    "case converter online title case",
    "clean extra spaces text formatter",
    "assignment text cleaner online",
  ],
  alternates: { canonical: "/tools/text-formatter" },
  openGraph: {
    title: "PDF Copy-Paste Text Cleaner & Case Formatter",
    description: "Clean broken PDF line breaks, remove extra spaces, and convert text to UPPERCASE, lowercase, Title Case, or Sentence case in 1 click.",
    url: "/tools/text-formatter",
    type: "website",
  },
};

export default function TextFormatterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
