import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab Observation Table & Slope Calculator | FormSeva Hub",
  description:
    "Enter X-Y practical lab readings (Voltage vs Current, Load vs Extension) to calculate Best-Fit Linear Slope (dy/dx), Intercept, Print PDF, or Export CSV.",
  keywords: [
    "lab observation table slope calculator",
    "linear regression best fit slope dy dx",
    "physics practical graph slope calculator",
    "observation table csv pdf exporter",
  ],
  alternates: { canonical: "/tools/lab-observation-table" },
};

export default function LabObservationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
