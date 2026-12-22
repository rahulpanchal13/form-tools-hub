import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scientific Notation & E-Notation Converter (Physics / Chem) | FormSeva Hub",
  description:
    "Convert standard decimals to Scientific Notation (a × 10ⁿ) and E-Notation, and inspect significant figures for Physics, Chemistry, and JEE/NEET.",
  keywords: [
    "scientific notation converter online",
    "decimal to scientific notation calculator",
    "e notation converter",
    "physics lab scientific notation",
  ],
  alternates: { canonical: "/tools/scientific-notation" },
};

export default function ScientificNotationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
