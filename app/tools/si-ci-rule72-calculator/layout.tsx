import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SI vs CI & Rule of 72 Doubling Time Calculator",
  description:
    "Compare Simple Interest (SI) vs Compound Interest (CI) maturity amounts and check Exact Doubling Time vs Rule of 72 approximation.",
  keywords: [
    "simple vs compound interest calculator",
    "rule of 72 doubling time calculator",
    "quantitative aptitude commerce",
  ],
  alternates: { canonical: "/tools/si-ci-rule72-calculator" },
  openGraph: {
    title: "SI vs CI & Rule of 72 Doubling Time Calculator",
    description: "Compare Simple Interest (SI) vs Compound Interest (CI) maturity amounts and check Exact Doubling Time vs Rule of 72 approximation.",
    url: "/tools/si-ci-rule72-calculator",
    type: "website",
  },
};

export default function SiCiRule72Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
