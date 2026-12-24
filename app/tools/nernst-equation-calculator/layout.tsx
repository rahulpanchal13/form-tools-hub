import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nernst Equation (E_cell) Calculator",
  description:
    "Calculate Non-Standard Cell Potential E_cell = E°_cell - (0.0591/n)·log10(Q) and Gibbs Free Energy ΔG° for Electrochemistry.",
  keywords: [
    "nernst equation calculator",
    "e cell electrochemistry calculator",
    "jee neet nernst equation",
  ],
  alternates: { canonical: "/tools/nernst-equation-calculator" },
  openGraph: {
    title: "Nernst Equation (E_cell) Calculator",
    description: "Calculate Non-Standard Cell Potential E_cell = E°_cell - (0.0591/n)·log10(Q) and Gibbs Free Energy ΔG° for Electrochemistry.",
    url: "/tools/nernst-equation-calculator",
    type: "website",
  },
};

export default function NernstEquationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
