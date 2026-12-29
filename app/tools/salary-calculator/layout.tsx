import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Central & State Govt Salary Calculator (7th Pay Commission & Fix-Pay)",
  description:
    "Free Central Government & State Govt Salary Calculator (7th Pay Commission). Estimate monthly Gross & In-Hand salary with DA, HRA, TA, NPS & Tax for SSC, UPSC, GPSC, Clerk & PSI.",
  keywords: [
    "central government salary calculator",
    "govt job salary calculator",
    "7th pay commission salary calculator",
    "gujarat clerk salary calculator",
    "gpsc class 1 2 salary",
  ],
  alternates: { canonical: "/tools/salary-calculator" },
  openGraph: {
    title: "Central & State Govt Salary Calculator (7th Pay Commission & Fix-Pay)",
    description:
      "Free Central Government & State Govt Salary Calculator (7th Pay Commission). Estimate monthly Gross & In-Hand salary with DA, HRA, TA, NPS & Tax for SSC, UPSC, GPSC, Clerk & PSI.",
    url: "/tools/salary-calculator",
    type: "website",
  },
};

export default function SalaryCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
