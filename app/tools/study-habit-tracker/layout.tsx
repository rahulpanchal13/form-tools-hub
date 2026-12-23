import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daily Study Habit & Consistency Tracker | FormSeva Hub",
  description:
    "Track daily study habits (Revision, Mock Practice, Numericals, Reading) across the week and calculate your consistency score — 100% offline.",
  keywords: [
    "daily study habit tracker student",
    "weekly study consistency tracker",
    "exam preparation habit checklist",
    "student routine tracker offline",
  ],
  alternates: { canonical: "/tools/study-habit-tracker" },
};

export default function StudyHabitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
