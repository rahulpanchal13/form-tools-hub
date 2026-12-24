import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Govt Job Salary Calculator (7th Pay Commission & Fix-Pay)",
  description:
    "Calculate monthly in-hand salary for GPSC, Clerk, Talati, Police Constable, PSI, SSC, and UPSC jobs with DA, HRA, TA, NPS, and Professional Tax.",
  keywords: [
    "govt job salary calculator",
    "7th pay commission salary calculator",
    "gujarat clerk salary calculator",
    "gpsc class 1 2 salary",
  ],
  alternates: { canonical: "/tools/salary-calculator" },
  openGraph: {
    title: "Govt Job Salary Calculator (7th Pay Commission & Fix-Pay)",
    description: "Calculate monthly in-hand salary for GPSC, Clerk, Talati, Police Constable, PSI, SSC, and UPSC jobs with DA, HRA, TA, NPS, and Professional Tax.",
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
