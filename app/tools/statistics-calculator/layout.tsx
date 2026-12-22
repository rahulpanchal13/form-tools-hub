import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mean, Median, Mode & Standard Deviation Calculator | FormSeva Hub",
  description:
    "Calculate Mean, Median, Mode, Range, Variance, and Standard Deviation from comma or space-separated numbers for Maths, Statistics, and Lab readings.",
  keywords: [
    "mean median mode standard deviation calculator",
    "statistics calculator for students",
    "sample and population standard deviation",
    "variance calculator online free",
  ],
  alternates: { canonical: "/tools/statistics-calculator" },
};

export default function StatisticsCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
