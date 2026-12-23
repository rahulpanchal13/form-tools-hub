import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2's Complement (8-bit / 16-bit) Converter | FormSeva Hub",
  description:
    "Convert signed integers (-128 to +127 or 16-bit) into 1's Complement, 2's Complement Binary, and Hexadecimal for COA & Digital Logic.",
  keywords: [
    "twos complement calculator 8 bit 16 bit",
    "signed binary converter coa",
    "ones complement twos complement",
  ],
  alternates: { canonical: "/tools/twos-complement-calculator" },
};

export default function TwosComplementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
