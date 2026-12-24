import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project & Viva Internal Marks Rubric Calculator",
  description:
    "Calculate college practical, viva, or mini-project internal assessment marks across Attendance, Journal, Presentation, and Viva components.",
  keywords: [
    "internal marks rubric calculator",
    "college viva project marks estimator",
    "practical journal attendance marks calculator",
    "student assessment rubric calculator",
  ],
  alternates: { canonical: "/tools/rubric-score-calculator" },
  openGraph: {
    title: "Project & Viva Internal Marks Rubric Calculator",
    description: "Calculate college practical, viva, or mini-project internal assessment marks across Attendance, Journal, Presentation, and Viva components.",
    url: "/tools/rubric-score-calculator",
    type: "website",
  },
};

export default function RubricScoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
