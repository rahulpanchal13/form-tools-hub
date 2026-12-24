import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partial Fractions (2 Linear Factors) Decomposer",
  description:
    "Decompose (px + q) / [(x - a)(x - b)] into A / (x - a) + B / (x - b) instantly for Integration and Laplace Transforms.",
  keywords: [
    "partial fractions calculator",
    "heaviside cover up partial fractions",
    "integration laplace transform maths",
  ],
  alternates: { canonical: "/tools/partial-fractions-calculator" },
  openGraph: {
    title: "Partial Fractions (2 Linear Factors) Decomposer",
    description: "Decompose (px + q) / [(x - a)(x - b)] into A / (x - a) + B / (x - b) instantly for Integration and Laplace Transforms.",
    url: "/tools/partial-fractions-calculator",
    type: "website",
  },
};

export default function PartialFractionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
