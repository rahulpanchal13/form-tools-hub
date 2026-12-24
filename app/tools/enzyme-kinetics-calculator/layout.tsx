import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enzyme Kinetics (Michaelis-Menten) Calculator",
  description:
    "Calculate Enzyme Reaction Velocity v = Vmax[S] / (Km + [S]) and Lineweaver-Burk double-reciprocal intercepts for Biochemistry & Biotech.",
  keywords: [
    "michaelis menten calculator",
    "enzyme kinetics vmax km calculator",
    "lineweaver burk biochemistry",
  ],
  alternates: { canonical: "/tools/enzyme-kinetics-calculator" },
  openGraph: {
    title: "Enzyme Kinetics (Michaelis-Menten) Calculator",
    description: "Calculate Enzyme Reaction Velocity v = Vmax[S] / (Km + [S]) and Lineweaver-Burk double-reciprocal intercepts for Biochemistry & Biotech.",
    url: "/tools/enzyme-kinetics-calculator",
    type: "website",
  },
};

export default function EnzymeKineticsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
