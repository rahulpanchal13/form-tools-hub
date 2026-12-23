import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Group Presentation Time-Split Planner | FormSeva Hub",
  description:
    "Divide total presentation slot minutes fairly among group members with a built-in Q&A buffer for college seminars and viva exams.",
  keywords: [
    "group presentation time splitter",
    "seminar speaking time calculator",
    "college viva presentation planner",
  ],
  alternates: { canonical: "/tools/presentation-time-splitter" },
};

export default function PresentationTimeSplitterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
