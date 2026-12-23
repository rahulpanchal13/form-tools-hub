import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Depreciation (SLM & WDV) Accounting Calculator | FormSeva Hub",
  description:
    "Generate a year-by-year Depreciation Schedule using Straight-Line Method (SLM) and Written Down Value (WDV) for B.Com, BBA, and CA Foundation.",
  keywords: [
    "depreciation calculator slm wdv",
    "straight line written down value schedule",
    "bcom ca foundation accountancy calculator",
  ],
  alternates: { canonical: "/tools/depreciation-calculator" },
};

export default function DepreciationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
