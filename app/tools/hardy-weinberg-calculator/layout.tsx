import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hardy-Weinberg Equilibrium (NEET Biology) Calculator",
  description:
    "Calculate allele frequencies (p, q) and genotype frequencies (p², 2pq, q²) for Class 12 Biology and NEET Evolution numericals.",
  keywords: [
    "hardy weinberg equilibrium calculator neet",
    "p2 2pq q2 genotype frequency calculator",
    "class 12 biology evolution calculator",
  ],
  alternates: { canonical: "/tools/hardy-weinberg-calculator" },
  openGraph: {
    title: "Hardy-Weinberg Equilibrium (NEET Biology) Calculator",
    description: "Calculate allele frequencies (p, q) and genotype frequencies (p², 2pq, q²) for Class 12 Biology and NEET Evolution numericals.",
    url: "/tools/hardy-weinberg-calculator",
    type: "website",
  },
};

export default function HardyWeinbergLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
