import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shannon Entropy H(X) Calculator | FormSeva Hub",
  description:
    "Calculate Information Theory Shannon Entropy H(X) = -Σ p_i log2(p_i) in bits/symbol and redundancy from discrete symbol probabilities.",
  keywords: [
    "shannon entropy calculator",
    "information theory bits per symbol",
    "huffman coding entropy limit",
  ],
  alternates: { canonical: "/tools/shannon-entropy-calculator" },
};

export default function ShannonEntropyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
