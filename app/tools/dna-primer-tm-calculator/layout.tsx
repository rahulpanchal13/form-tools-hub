import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DNA Primer Tm & GC% Calculator",
  description:
    "Calculate DNA oligonucleotide length, GC Content %, and Melting Temperature (Tm) using the Wallace Rule and Salt-Adjusted formula for Biotech & Biology.",
  keywords: [
    "dna primer tm calculator",
    "gc content percentage calculator",
    "pcr annealing temperature biology",
  ],
  alternates: { canonical: "/tools/dna-primer-tm-calculator" },
  openGraph: {
    title: "DNA Primer Tm & GC% Calculator",
    description: "Calculate DNA oligonucleotide length, GC Content %, and Melting Temperature (Tm) using the Wallace Rule and Salt-Adjusted formula for Biotech & Biology.",
    url: "/tools/dna-primer-tm-calculator",
    type: "website",
  },
};

export default function DnaPrimerTmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
