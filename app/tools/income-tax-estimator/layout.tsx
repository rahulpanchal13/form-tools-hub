import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "India New-Regime Income Tax Estimator (FY 2025-26)",
  description:
    "Estimate Indian Income Tax under the New Tax Regime with Standard Deduction (₹75,000), Section 87A Rebate, slab-wise tax, and 4% Health & Education Cess.",
  keywords: [
    "india new tax regime calculator",
    "income tax estimator students commerce ca",
    "section 87a rebate slab calculator",
  ],
  alternates: { canonical: "/tools/income-tax-estimator" },
  openGraph: {
    title: "India New-Regime Income Tax Estimator (FY 2025-26)",
    description: "Estimate Indian Income Tax under the New Tax Regime with Standard Deduction (₹75,000), Section 87A Rebate, slab-wise tax, and 4% Health & Education Cess.",
    url: "/tools/income-tax-estimator",
    type: "website",
  },
};

export default function IncomeTaxEstimatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
