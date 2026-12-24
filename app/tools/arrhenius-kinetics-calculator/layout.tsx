import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arrhenius Activation Energy (Ea) Calculator",
  description:
    "Solve Arrhenius Equation ln(k2/k1) = (Ea/R)(1/T1 - 1/T2) for Chemical Kinetics Activation Energy Ea in kJ/mol for Class 12, JEE, and NEET.",
  keywords: [
    "arrhenius equation activation energy calculator",
    "chemical kinetics k1 k2 t1 t2",
    "activation energy ea kj mol",
    "jee neet chemical kinetics calculator",
  ],
  alternates: { canonical: "/tools/arrhenius-kinetics-calculator" },
  openGraph: {
    title: "Arrhenius Activation Energy (Ea) Calculator",
    description: "Solve Arrhenius Equation ln(k2/k1) = (Ea/R)(1/T1 - 1/T2) for Chemical Kinetics Activation Energy Ea in kJ/mol for Class 12, JEE, and NEET.",
    url: "/tools/arrhenius-kinetics-calculator",
    type: "website",
  },
};

export default function ArrheniusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
