import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partial Fractions (2 Linear Factors) Decomposer | FormSeva Hub",
  description:
    "Decompose (px + q) / [(x - a)(x - b)] into A / (x - a) + B / (x - b) instantly for Integration and Laplace Transforms.",
  keywords: [
    "partial fractions calculator",
    "heaviside cover up partial fractions",
    "integration laplace transform maths",
  ],
  alternates: { canonical: "/tools/partial-fractions-calculator" },
};

export default function PartialFractionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
