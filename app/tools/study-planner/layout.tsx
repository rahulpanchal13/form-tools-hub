import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Study Planner & Syllabus Tracker (Day-Wise Exam Plan)",
  description:
    "Create a day-wise suggested study plan around your exam date, daily study hours, and weak subjects, or track chapter-by-chapter syllabus revision locally in your browser.",
  keywords: [
    "study planner",
    "day wise study planner for exams",
    "exam syllabus tracker online",
    "chapter revision checklist for students",
    "gpsc upsc board study planner",
  ],
  alternates: { canonical: "/tools/study-planner" },
  openGraph: {
    title: "Study Planner & Syllabus Tracker (Day-Wise Exam Plan)",
    description:
      "Create a day-wise suggested study plan around your exam date, daily study hours, and weak subjects, or track chapter-by-chapter syllabus revision locally in your browser.",
    url: "/tools/study-planner",
    type: "website",
  },
};

export default function StudyPlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
