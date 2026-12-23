import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Group Project & Task Tracker | FormSeva Hub",
  description:
    "Organize semester group project modules, assign teammates, set due dates, and track Pending / In Progress / Done status locally in your browser.",
  keywords: [
    "college group project task tracker",
    "student team assignment planner",
    "semester project module tracker",
    "group project role splitter",
  ],
  alternates: { canonical: "/tools/group-project-tracker" },
};

export default function GroupProjectTrackerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
