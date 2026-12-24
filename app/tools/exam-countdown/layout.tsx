import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Countdown & Syllabus Progress Tracker",
  description:
    "Track days left for Semester, JEE, NEET, GATE, or GPSC exams alongside chapter-wise syllabus completion percentage and daily study pace — 100% offline.",
  keywords: [
    "exam countdown tracker online",
    "syllabus completion tracker student",
    "days left for exam calculator",
    "jee neet gpsc exam countdown",
  ],
  alternates: { canonical: "/tools/exam-countdown" },
  openGraph: {
    title: "Exam Countdown & Syllabus Progress Tracker",
    description: "Track days left for Semester, JEE, NEET, GATE, or GPSC exams alongside chapter-wise syllabus completion percentage and daily study pace — 100% offline.",
    url: "/tools/exam-countdown",
    type: "website",
  },
};

export default function ExamCountdownLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
