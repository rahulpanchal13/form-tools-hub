import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Hall Time-Per-Question Pacing Calculator",
  description:
    "Plan your exact time per question (minutes/seconds) and OMR/revision buffer for JEE, NEET, GPSC, SSC, UPSC, and Board exams.",
  keywords: [
    "exam time per question calculator",
    "jee neet exam pacing planner",
    "omr filling revision buffer calculator",
    "competitive exam time management",
  ],
  alternates: { canonical: "/tools/exam-pacing-calculator" },
  openGraph: {
    title: "Exam Hall Time-Per-Question Pacing Calculator",
    description: "Plan your exact time per question (minutes/seconds) and OMR/revision buffer for JEE, NEET, GPSC, SSC, UPSC, and Board exams.",
    url: "/tools/exam-pacing-calculator",
    type: "website",
  },
};

export default function ExamPacingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
