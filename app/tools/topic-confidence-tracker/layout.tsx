import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Topic Confidence Matrix (Weak / Medium / Strong)",
  description:
    "Track chapter-wise syllabus confidence (Weak, Medium, Strong) locally in your browser to prioritize weak topics before JEE, NEET, GATE, or Board exams.",
  keywords: [
    "syllabus topic confidence tracker",
    "weak medium strong chapter tracker",
    "exam revision priority matrix",
  ],
  alternates: { canonical: "/tools/topic-confidence-tracker" },
  openGraph: {
    title: "Topic Confidence Matrix (Weak / Medium / Strong)",
    description: "Track chapter-wise syllabus confidence (Weak, Medium, Strong) locally in your browser to prioritize weak topics before JEE, NEET, GATE, or Board exams.",
    url: "/tools/topic-confidence-tracker",
    type: "website",
  },
};

export default function TopicConfidenceTrackerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
