import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subject-Wise Weekly Study Goal Tracker",
  description:
    "Set weekly study hour targets per subject, log completed hours offline in your browser, and monitor subject-wise completion percentages.",
  keywords: [
    "weekly study goal tracker",
    "subject study hours tracker",
    "jee neet gate study planner",
  ],
  alternates: { canonical: "/tools/weekly-study-goal-tracker" },
  openGraph: {
    title: "Subject-Wise Weekly Study Goal Tracker",
    description: "Set weekly study hour targets per subject, log completed hours offline in your browser, and monitor subject-wise completion percentages.",
    url: "/tools/weekly-study-goal-tracker",
    type: "website",
  },
};

export default function WeeklyStudyGoalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
