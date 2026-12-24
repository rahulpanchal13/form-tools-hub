import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Study Hours Allocator (By Subject Difficulty)",
  description:
    "Automatically split your daily study hours across Easy, Medium, and Hard subjects to prepare smarter for board, college, and competitive exams.",
  keywords: [
    "study hours allocator calculator",
    "daily study time splitter by subject",
    "exam preparation time planner",
    "smart study schedule generator",
  ],
  alternates: { canonical: "/tools/study-hours-allocator" },
  openGraph: {
    title: "Smart Study Hours Allocator (By Subject Difficulty)",
    description: "Automatically split your daily study hours across Easy, Medium, and Hard subjects to prepare smarter for board, college, and competitive exams.",
    url: "/tools/study-hours-allocator",
    type: "website",
  },
};

export default function StudyHoursAllocatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
