import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IEEE-754 (32-bit Float) Binary & Hex Converter",
  description:
    "Convert any decimal number into 32-bit IEEE-754 Single-Precision Floating Point Sign, Exponent, Mantissa, and Hexadecimal for COA exams.",
  keywords: [
    "ieee 754 32 bit float converter",
    "sign exponent mantissa calculator",
    "computer architecture ieee 754",
  ],
  alternates: { canonical: "/tools/ieee754-converter" },
  openGraph: {
    title: "IEEE-754 (32-bit Float) Binary & Hex Converter",
    description: "Convert any decimal number into 32-bit IEEE-754 Single-Precision Floating Point Sign, Exponent, Mantissa, and Hexadecimal for COA exams.",
    url: "/tools/ieee754-converter",
    type: "website",
  },
};

export default function Ieee754Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
