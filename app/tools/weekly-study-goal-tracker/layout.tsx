import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subject-Wise Weekly Study Goal Tracker | FormSeva Hub",
  description:
    "Set weekly study hour targets per subject, log completed hours offline in your browser, and monitor subject-wise completion percentages.",
  keywords: [
    "weekly study goal tracker",
    "subject study hours tracker",
    "jee neet gate study planner",
  ],
  alternates: { canonical: "/tools/weekly-study-goal-tracker" },
};

export default function WeeklyStudyGoalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
