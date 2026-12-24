import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Z-Score & Normal Distribution Percentile Calculator",
  description:
    "Calculate Z-Score (z = (x - μ)/σ) and Normal Distribution Cumulative Percentile % for Statistics, Data Science, BBA, and MBA.",
  keywords: [
    "z score calculator normal percentile",
    "standard normal distribution p value",
    "statistics z score formula calculator",
  ],
  alternates: { canonical: "/tools/zscore-calculator" },
  openGraph: {
    title: "Z-Score & Normal Distribution Percentile Calculator",
    description: "Calculate Z-Score (z = (x - μ)/σ) and Normal Distribution Cumulative Percentile % for Statistics, Data Science, BBA, and MBA.",
    url: "/tools/zscore-calculator",
    type: "website",
  },
};

export default function ZScoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
