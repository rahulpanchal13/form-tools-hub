import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Syllabus & Chapter Revision Tracker",
  description:
    "Track your exam syllabus chapters with Not Started, Revised, and Mastered status plus overall completion percentage. Saved locally in your browser.",
  keywords: [
    "exam syllabus tracker online",
    "chapter revision checklist for students",
    "gpsc upsc board study planner",
    "syllabus completion tracker free",
  ],
  alternates: { canonical: "/tools/study-planner" },
  openGraph: {
    title: "Exam Syllabus & Chapter Revision Tracker",
    description: "Track your exam syllabus chapters with Not Started, Revised, and Mastered status plus overall completion percentage. Saved locally in your browser.",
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
