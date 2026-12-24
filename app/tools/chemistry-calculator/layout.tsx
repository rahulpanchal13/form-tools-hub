import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chemistry Molarity, Dilution (M1V1 = M2V2) & pH Calculator",
  description:
    "Calculate Molarity, Solution Dilution (M1V1 = M2V2), and pH / pOH values for 11th–12th Science, B.Sc Chemistry, and Pharmacy labs.",
  keywords: [
    "molarity calculator chemistry",
    "m1v1 m2v2 dilution calculator",
    "ph and poh calculator",
    "chemistry lab calculator for students",
  ],
  alternates: { canonical: "/tools/chemistry-calculator" },
  openGraph: {
    title: "Chemistry Molarity, Dilution (M1V1 = M2V2) & pH Calculator",
    description: "Calculate Molarity, Solution Dilution (M1V1 = M2V2), and pH / pOH values for 11th–12th Science, B.Sc Chemistry, and Pharmacy labs.",
    url: "/tools/chemistry-calculator",
    type: "website",
  },
};

export default function ChemistryCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
