import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Binomial Probability P(X = k) Calculator",
  description:
    "Calculate Binomial Distribution probability P(X = k) = nCk · p^k · (1-p)^(n-k), cumulative P(X ≤ k), Mean (np), and Variance np(1-p) for JEE & Class 12 Maths.",
  keywords: [
    "binomial probability calculator",
    "binomial distribution mean variance",
    "nCk p^k q^(n-k) calculator",
  ],
  alternates: { canonical: "/tools/binomial-probability-calculator" },
  openGraph: {
    title: "Binomial Probability P(X = k) Calculator",
    description: "Calculate Binomial Distribution probability P(X = k) = nCk · p^k · (1-p)^(n-k), cumulative P(X ≤ k), Mean (np), and Variance np(1-p) for JEE & Class 12 Maths.",
    url: "/tools/binomial-probability-calculator",
    type: "website",
  },
};

export default function BinomialProbabilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
