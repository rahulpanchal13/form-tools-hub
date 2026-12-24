import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acid-Base Titration (N1V1 = N2V2) Calculator",
  description:
    "Solve Acid-Base Titration equivalence N1V1 = N2V2 and convert Molarity to Normality for Chemistry & Pharmacy practicals.",
  keywords: [
    "acid base titration calculator n1v1 n2v2",
    "molarity to normality calculator",
    "chemistry titration practical calculator",
  ],
  alternates: { canonical: "/tools/titration-calculator" },
  openGraph: {
    title: "Acid-Base Titration (N1V1 = N2V2) Calculator",
    description: "Solve Acid-Base Titration equivalence N1V1 = N2V2 and convert Molarity to Normality for Chemistry & Pharmacy practicals.",
    url: "/tools/titration-calculator",
    type: "website",
  },
};

export default function TitrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
