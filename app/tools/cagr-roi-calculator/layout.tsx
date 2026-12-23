import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CAGR, ROI & Rule of 72 Calculator | FormSeva Hub",
  description:
    "Calculate Compound Annual Growth Rate (CAGR), Total Return on Investment (ROI %), and Doubling Time (Rule of 72) for Finance, BBA, and MBA.",
  keywords: [
    "cagr roi calculator finance",
    "rule of 72 doubling time calculator",
    "compound annual growth rate formula",
  ],
  alternates: { canonical: "/tools/cagr-roi-calculator" },
};

export default function CagrRoiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
