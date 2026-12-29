import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Score & Negative Marking Calculator (MPSC, GPSC, SSC, UPSC)",
  description:
    "Calculate your net exam score from your answer key with 1/3, 1/4, -0.25, -0.5, or -1 negative marking. Instant score, percentage & accuracy for MPSC, GPSC, SSC, UPSC & NEET.",
  keywords: [
    "mpsc score calculator",
    "negative marking calculator",
    "gpsc score calculator",
    "ssc marks calculator",
    "neet score calculator",
  ],
  alternates: { canonical: "/tools/exam-score" },
  openGraph: {
    title: "Exam Score & Negative Marking Calculator (MPSC, GPSC, SSC, UPSC)",
    description:
      "Calculate your net exam score from your answer key with 1/3, 1/4, -0.25, -0.5, or -1 negative marking. Instant score, percentage & accuracy for MPSC, GPSC, SSC, UPSC & NEET.",
    url: "/tools/exam-score",
    type: "website",
  },
};

export default function ExamScoreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
