import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Punnett Square (Mendelian Cross) Simulator",
  description:
    "Generate Monohybrid Punnett Square grids, genotype ratios (1:2:1), and phenotype ratios (3:1) from Parent 1 & Parent 2 alleles for NEET Biology.",
  keywords: [
    "punnett square calculator",
    "mendelian genetics cross simulator",
    "neet biology genotype phenotype ratio",
  ],
  alternates: { canonical: "/tools/punnett-square-simulator" },
  openGraph: {
    title: "Punnett Square (Mendelian Cross) Simulator",
    description: "Generate Monohybrid Punnett Square grids, genotype ratios (1:2:1), and phenotype ratios (3:1) from Parent 1 & Parent 2 alleles for NEET Biology.",
    url: "/tools/punnett-square-simulator",
    type: "website",
  },
};

export default function PunnettSquareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
