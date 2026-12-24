import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Raoult's Law & Vapor Pressure Calculator",
  description:
    "Calculate Total Vapor Pressure of an Ideal Binary Solution (P_total = P°A·XA + P°B·XB) and Vapor Phase Mole Fractions for Chemistry.",
  keywords: [
    "raoults law vapor pressure calculator",
    "ideal binary solution mole fraction",
    "class 12 solutions chemistry calculator",
  ],
  alternates: { canonical: "/tools/raoults-law-calculator" },
  openGraph: {
    title: "Raoult's Law & Vapor Pressure Calculator",
    description: "Calculate Total Vapor Pressure of an Ideal Binary Solution (P_total = P°A·XA + P°B·XB) and Vapor Phase Mole Fractions for Chemistry.",
    url: "/tools/raoults-law-calculator",
    type: "website",
  },
};

export default function RaoultsLawLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
