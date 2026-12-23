import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Empirical & Molecular Formula Finder | FormSeva Hub",
  description:
    "Calculate Empirical Formula and Molecular Formula from % composition of C, H, N, O and Molar Mass for Class 11 Chemistry, JEE, and NEET.",
  keywords: [
    "empirical formula calculator percent composition",
    "molecular formula finder chemistry",
    "mole concept empirical formula",
  ],
  alternates: { canonical: "/tools/empirical-formula-calculator" },
};

export default function EmpiricalFormulaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
