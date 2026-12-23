import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accounting Ratios (Current, Quick & ROE) Calculator | FormSeva Hub",
  description:
    "Calculate Current Ratio, Quick Ratio, Debt-to-Equity Ratio, and Return on Equity (ROE %) for B.Com, BBA, MBA, and CA Accountancy.",
  keywords: [
    "accounting ratios calculator current quick roe",
    "debt to equity ratio calculator",
    "bcom ca financial ratio analysis",
  ],
  alternates: { canonical: "/tools/financial-ratios-calculator" },
};

export default function FinancialRatiosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
