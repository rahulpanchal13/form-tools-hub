import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Poisson Distribution P(X = k) Calculator",
  description:
    "Calculate exact Poisson Probability P(X = k) = e^(-λ) λ^k / k!, cumulative P(X ≤ k), Mean, and Standard Deviation for Statistics & Engineering.",
  keywords: [
    "poisson distribution calculator",
    "poisson probability p(x=k)",
    "lambda poisson mean variance",
  ],
  alternates: { canonical: "/tools/poisson-distribution-calculator" },
  openGraph: {
    title: "Poisson Distribution P(X = k) Calculator",
    description: "Calculate exact Poisson Probability P(X = k) = e^(-λ) λ^k / k!, cumulative P(X ≤ k), Mean, and Standard Deviation for Statistics & Engineering.",
    url: "/tools/poisson-distribution-calculator",
    type: "website",
  },
};

export default function PoissonDistributionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
