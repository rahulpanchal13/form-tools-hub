import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Molarity, Molality & Normality Inter-Converter | FormSeva Hub",
  description:
    "Convert Mass Percentage (% w/w) and Solution Density (g/mL) into Molarity (M), Molality (m), and Normality (N) for JEE & NEET Chemistry.",
  keywords: [
    "molarity molality normality converter",
    "mass percent density to molarity",
    "solutions chemistry jee neet",
  ],
  alternates: { canonical: "/tools/molarity-molality-converter" },
};

export default function MolarityMolalityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
