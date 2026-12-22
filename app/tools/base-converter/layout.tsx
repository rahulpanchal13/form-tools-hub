import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Binary, Decimal, Octal & Hex Converter (CS / Engineering) | FormSeva Hub",
  description:
    "Convert numbers between Binary (Base 2), Octal (Base 8), Decimal (Base 10), and Hexadecimal (Base 16) instantly for BCA, MCA, B.Sc IT, and Engineering students.",
  keywords: [
    "binary to decimal converter",
    "decimal to hexadecimal converter",
    "number system converter online",
    "binary octal hex calculator",
  ],
  alternates: { canonical: "/tools/base-converter" },
};

export default function BaseConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
