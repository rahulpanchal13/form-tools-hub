import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Normal Distribution & Z-Table Area Calculator | FormSeva Hub",
  description:
    "Compute Z-score, Standard Normal CDF Area P(Z ≤ z), and Upper Tail P(Z > z) from Mean (μ), Standard Deviation (σ), and Value (x).",
  keywords: [
    "normal distribution calculator",
    "z table area calculator",
    "standard normal cdf p(z <= z)",
  ],
  alternates: { canonical: "/tools/normal-distribution-calculator" },
};

export default function NormalDistributionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
