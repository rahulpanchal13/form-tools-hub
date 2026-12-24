import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solubility Product (Ksp) & Molar Solubility Calculator",
  description:
    "Convert between Solubility Product Ksp and Molar Solubility s for AB, AB2, A2B, and AB3 sparingly soluble salts for JEE & NEET Chemistry.",
  keywords: [
    "ksp solubility product calculator",
    "molar solubility from ksp",
    "ionic equilibrium ksp chemistry",
  ],
  alternates: { canonical: "/tools/ksp-solubility-calculator" },
  openGraph: {
    title: "Solubility Product (Ksp) & Molar Solubility Calculator",
    description: "Convert between Solubility Product Ksp and Molar Solubility s for AB, AB2, A2B, and AB3 sparingly soluble salts for JEE & NEET Chemistry.",
    url: "/tools/ksp-solubility-calculator",
    type: "website",
  },
};

export default function KspSolubilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
