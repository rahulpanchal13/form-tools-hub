import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Negative Marking & Score Calculator (GPSC, SSC, UPSC, NEET)",
  description:
    "Calculate your net exam score, negative marking deduction (-0.25, -0.33, -0.5, -1), percentage, and accuracy from your answer key.",
  keywords: [
    "negative marking calculator",
    "gpsc score calculator",
    "ssc marks calculator",
    "neet score calculator",
  ],
  alternates: { canonical: "/tools/exam-score" },
  openGraph: {
    title: "Exam Negative Marking & Score Calculator (GPSC, SSC, UPSC, NEET)",
    description: "Calculate your net exam score, negative marking deduction (-0.25, -0.33, -0.5, -1), percentage, and accuracy from your answer key.",
    url: "/tools/exam-score",
    type: "website",
  },
};

export default function ExamScoreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
