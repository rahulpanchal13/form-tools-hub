import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admission Merit Score Calculator (Board + Entrance)",
  description:
    "Calculate your combined admission merit score from 12th Board marks and Entrance Exam (GUJCET / JEE / CET) with 50-50 or 60-40 weightage.",
  keywords: [
    "acpc merit calculator gujcet",
    "board plus gujcet merit score calculator",
    "12th plus entrance merit percentage",
    "college admission merit calculator",
  ],
  alternates: { canonical: "/tools/merit-calculator" },
  openGraph: {
    title: "Admission Merit Score Calculator (Board + Entrance)",
    description: "Calculate your combined admission merit score from 12th Board marks and Entrance Exam (GUJCET / JEE / CET) with 50-50 or 60-40 weightage.",
    url: "/tools/merit-calculator",
    type: "website",
  },
};

export default function MeritCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
