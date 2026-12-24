import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boolean Truth Table Generator (AND, OR, XOR, NOT)",
  description:
    "Generate truth tables for 2-variable and 3-variable Boolean logic expressions (AND, OR, XOR, NOT) instantly for CS, IT, and Digital Electronics.",
  keywords: [
    "truth table generator online",
    "boolean algebra truth table maker",
    "digital electronics logic gate table",
    "and or xor not truth table",
  ],
  alternates: { canonical: "/tools/truth-table" },
  openGraph: {
    title: "Boolean Truth Table Generator (AND, OR, XOR, NOT)",
    description: "Generate truth tables for 2-variable and 3-variable Boolean logic expressions (AND, OR, XOR, NOT) instantly for CS, IT, and Digital Electronics.",
    url: "/tools/truth-table",
    type: "website",
  },
};

export default function TruthTableLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
