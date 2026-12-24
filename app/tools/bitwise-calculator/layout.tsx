import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bitwise Operator Calculator (AND, OR, XOR, Shift)",
  description:
    "Calculate Bitwise AND (&), OR (|), XOR (^), Left Shift (<<), and Right Shift (>>) in both Decimal and 8-bit/16-bit Binary for C, C++, and Java.",
  keywords: [
    "bitwise operator calculator online",
    "binary and or xor calculator",
    "left shift right shift calculator",
    "c programming bitwise calculator",
  ],
  alternates: { canonical: "/tools/bitwise-calculator" },
  openGraph: {
    title: "Bitwise Operator Calculator (AND, OR, XOR, Shift)",
    description: "Calculate Bitwise AND (&), OR (|), XOR (^), Left Shift (<<), and Right Shift (>>) in both Decimal and 8-bit/16-bit Binary for C, C++, and Java.",
    url: "/tools/bitwise-calculator",
    type: "website",
  },
};

export default function BitwiseCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
