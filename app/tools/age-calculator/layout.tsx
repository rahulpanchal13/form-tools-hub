import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Age & Eligibility Calculator (Years, Months, Days)",
  description:
    "Calculate your exact age in years, months, and days as of any exam cut-off date for OJAS, GPSC, SSC, UPSC, and Banking with category relaxation check.",
  keywords: ["exam age calculator", "age calculator as on date", "govt exam age limit", "GPSC SSC age calculator"],
  alternates: { canonical: "/tools/age-calculator" },
  openGraph: {
    title: "Exam Age & Eligibility Calculator (Years, Months, Days)",
    description: "Calculate your exact age in years, months, and days as of any exam cut-off date for OJAS, GPSC, SSC, UPSC, and Banking with category relaxation check.",
    url: "/tools/age-calculator",
    type: "website",
  },
};

export default function AgeCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
