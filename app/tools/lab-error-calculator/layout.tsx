import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab Percentage Error & Significant Figures Calculator",
  description:
    "Calculate Percentage Error, Absolute Error, Mean Uncertainty from lab readings, and count or round Significant Figures for Physics & Chemistry practicals.",
  keywords: [
    "percentage error calculator lab",
    "significant figures counter and rounder",
    "mean absolute error physics practical",
    "lab uncertainty calculator",
  ],
  alternates: { canonical: "/tools/lab-error-calculator" },
  openGraph: {
    title: "Lab Percentage Error & Significant Figures Calculator",
    description: "Calculate Percentage Error, Absolute Error, Mean Uncertainty from lab readings, and count or round Significant Figures for Physics & Chemistry practicals.",
    url: "/tools/lab-error-calculator",
    type: "website",
  },
};

export default function LabErrorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
