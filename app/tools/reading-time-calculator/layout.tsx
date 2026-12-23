import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book & Syllabus Reading Time Estimator | FormSeva Hub",
  description:
    "Calculate how many hours and days it takes to finish a textbook, PDF notes, or syllabus based on total pages or words and your reading speed.",
  keywords: [
    "book reading time calculator",
    "syllabus reading planner student",
    "pages per hour study calculator",
    "pdf reading time estimator",
  ],
  alternates: { canonical: "/tools/reading-time-calculator" },
};

export default function ReadingTimeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
