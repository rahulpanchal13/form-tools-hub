import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text ↔ ASCII & Binary Translator (CS / Networking)",
  description:
    "Convert any text into ASCII Decimal codes, Hexadecimal, and 8-bit Binary, or decode Binary back to Text locally in your browser.",
  keywords: [
    "text to ascii and binary converter",
    "binary to text translator",
    "ascii code table converter",
    "cs networking binary encoder",
  ],
  alternates: { canonical: "/tools/ascii-converter" },
  openGraph: {
    title: "Text ↔ ASCII & Binary Translator (CS / Networking)",
    description: "Convert any text into ASCII Decimal codes, Hexadecimal, and 8-bit Binary, or decode Binary back to Text locally in your browser.",
    url: "/tools/ascii-converter",
    type: "website",
  },
};

export default function AsciiConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
