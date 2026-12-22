import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Percentile to Expected Rank Calculator (JEE, GUJCET, CAT) | FormSeva Hub",
  description:
    "Estimate your expected All-India or State Rank from your exam percentile and total appeared candidates for JEE Main, GUJCET, CAT, and MHT-CET.",
  keywords: [
    "percentile to rank calculator",
    "jee main percentile to rank",
    "gujcet percentile rank estimator",
    "cat percentile to rank calculator",
  ],
  alternates: { canonical: "/tools/rank-estimator" },
};

export default function RankEstimatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
