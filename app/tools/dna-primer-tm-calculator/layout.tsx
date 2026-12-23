import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DNA Primer Tm & GC% Calculator | FormSeva Hub",
  description:
    "Calculate DNA oligonucleotide length, GC Content %, and Melting Temperature (Tm) using the Wallace Rule and Salt-Adjusted formula for Biotech & Biology.",
  keywords: [
    "dna primer tm calculator",
    "gc content percentage calculator",
    "pcr annealing temperature biology",
  ],
  alternates: { canonical: "/tools/dna-primer-tm-calculator" },
};

export default function DnaPrimerTmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
