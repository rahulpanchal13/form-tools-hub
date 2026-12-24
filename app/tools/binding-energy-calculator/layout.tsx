import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nuclear Mass Defect & Binding Energy (Δmc²) Calculator",
  description:
    "Calculate Nuclear Mass Defect Δm (u), Total Binding Energy (MeV), and Binding Energy per Nucleon (BE/A) for Class 12 Physics Nuclei, JEE, and NEET.",
  keywords: [
    "nuclear binding energy calculator",
    "mass defect delta m c2 calculator",
    "binding energy per nucleon physics",
    "jee neet nuclei chapter calculator",
  ],
  alternates: { canonical: "/tools/binding-energy-calculator" },
  openGraph: {
    title: "Nuclear Mass Defect & Binding Energy (Δmc²) Calculator",
    description: "Calculate Nuclear Mass Defect Δm (u), Total Binding Energy (MeV), and Binding Energy per Nucleon (BE/A) for Class 12 Physics Nuclei, JEE, and NEET.",
    url: "/tools/binding-energy-calculator",
    type: "website",
  },
};

export default function BindingEnergyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
