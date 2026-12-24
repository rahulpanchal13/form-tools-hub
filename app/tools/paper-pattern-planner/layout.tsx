import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Question Paper Pattern & Target Marks Planner",
  description:
    "Plan section-wise target marks (Q1–Q5) for GTU 70-mark, Board, or University exams and track expected total score.",
  keywords: [
    "gtu 70 marks question paper planner",
    "exam section wise target marks planner",
    "university exam paper strategy",
    "board exam marks planner",
  ],
  alternates: { canonical: "/tools/paper-pattern-planner" },
  openGraph: {
    title: "Exam Question Paper Pattern & Target Marks Planner",
    description: "Plan section-wise target marks (Q1–Q5) for GTU 70-mark, Board, or University exams and track expected total score.",
    url: "/tools/paper-pattern-planner",
    type: "website",
  },
};

export default function PaperPatternLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
