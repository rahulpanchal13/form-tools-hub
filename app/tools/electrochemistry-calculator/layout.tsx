import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Electrochemistry & Nernst Equation Calculator",
  description:
    "Calculate Standard Cell EMF (E°cell), Nernst Equation Cell Potential at 298K, and Gibbs Free Energy ΔG° for Class 12 Chemistry, JEE, and NEET.",
  keywords: [
    "nernst equation calculator chemistry",
    "electrochemistry cell emf calculator",
    "gibbs free energy delta g nfe0",
    "jee neet electrochemistry numericals",
  ],
  alternates: { canonical: "/tools/electrochemistry-calculator" },
  openGraph: {
    title: "Electrochemistry & Nernst Equation Calculator",
    description: "Calculate Standard Cell EMF (E°cell), Nernst Equation Cell Potential at 298K, and Gibbs Free Energy ΔG° for Class 12 Chemistry, JEE, and NEET.",
    url: "/tools/electrochemistry-calculator",
    type: "website",
  },
};

export default function ElectrochemistryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
