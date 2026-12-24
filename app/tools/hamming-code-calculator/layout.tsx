import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hamming (7,4) Error-Correction Encoder & Detector",
  description:
    "Encode 4 data bits into a 7-bit Hamming (7,4) codeword (even parity) and detect single-bit error positions via syndrome bits for DLD & CN.",
  keywords: [
    "hamming 7 4 code calculator",
    "error correction syndrome bit locator",
    "digital logic computer networks",
  ],
  alternates: { canonical: "/tools/hamming-code-calculator" },
  openGraph: {
    title: "Hamming (7,4) Error-Correction Encoder & Detector",
    description: "Encode 4 data bits into a 7-bit Hamming (7,4) codeword (even parity) and detect single-bit error positions via syndrome bits for DLD & CN.",
    url: "/tools/hamming-code-calculator",
    type: "website",
  },
};

export default function HammingCodeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
