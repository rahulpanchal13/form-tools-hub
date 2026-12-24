import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roman Numerals Converter (Number ↔ Roman)",
  description:
    "Convert numbers (1–3999) to Roman Numerals and Roman Numerals back to numbers instantly for Maths, History, and document headings.",
  keywords: [
    "roman numerals converter",
    "convert number to roman numeral",
    "2026 in roman numerals",
    "roman numeral to number calculator",
  ],
  alternates: { canonical: "/tools/roman-numerals" },
  openGraph: {
    title: "Roman Numerals Converter (Number ↔ Roman)",
    description: "Convert numbers (1–3999) to Roman Numerals and Roman Numerals back to numbers instantly for Maths, History, and document headings.",
    url: "/tools/roman-numerals",
    type: "website",
  },
};

export default function RomanNumeralsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
