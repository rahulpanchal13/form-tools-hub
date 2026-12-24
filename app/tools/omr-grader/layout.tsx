import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MCQ Mock Test & OMR Sheet Checker (+4/-1, +1/-0.25)",
  description:
    "Practice MCQ mock tests with interactive A/B/C/D OMR bubbles, compare with Answer Key, and calculate exact score with negative marking (+4/-1, +1/-0.25).",
  keywords: [
    "omr sheet checker online",
    "mcq mock test grader with negative marking",
    "neet jee gpsc omr practice sheet",
    "answer key score calculator",
  ],
  alternates: { canonical: "/tools/omr-grader" },
  openGraph: {
    title: "MCQ Mock Test & OMR Sheet Checker (+4/-1, +1/-0.25)",
    description: "Practice MCQ mock tests with interactive A/B/C/D OMR bubbles, compare with Answer Key, and calculate exact score with negative marking (+4/-1, +1/-0.25).",
    url: "/tools/omr-grader",
    type: "website",
  },
};

export default function OmrGraderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
