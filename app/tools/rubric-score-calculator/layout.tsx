import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project & Viva Internal Marks Rubric Calculator | FormSeva Hub",
  description:
    "Calculate college practical, viva, or mini-project internal assessment marks across Attendance, Journal, Presentation, and Viva components.",
  keywords: [
    "internal marks rubric calculator",
    "college viva project marks estimator",
    "practical journal attendance marks calculator",
    "student assessment rubric calculator",
  ],
  alternates: { canonical: "/tools/rubric-score-calculator" },
};

export default function RubricScoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
