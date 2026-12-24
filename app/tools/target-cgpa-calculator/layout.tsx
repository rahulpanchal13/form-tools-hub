import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Target CGPA Predictor (Required SGPA Calculator)",
  description:
    "Find out what SGPA / SPI you need in your upcoming semesters to achieve your target CGPA or CPI for placements and scholarships.",
  keywords: [
    "target cgpa calculator",
    "required sgpa calculator",
    "how much sgpa needed for 8 cgpa",
    "gtu cpi predictor",
  ],
  alternates: { canonical: "/tools/target-cgpa-calculator" },
  openGraph: {
    title: "Target CGPA Predictor (Required SGPA Calculator)",
    description: "Find out what SGPA / SPI you need in your upcoming semesters to achieve your target CGPA or CPI for placements and scholarships.",
    url: "/tools/target-cgpa-calculator",
    type: "website",
  },
};

export default function TargetCgpaCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
