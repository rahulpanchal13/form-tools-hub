import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assignment & Lab Deadline Countdown Tracker | FormSeva Hub",
  description:
    "Track college assignments, practical files, and project submission deadlines offline with live Days-Left / Overdue countdown badges.",
  keywords: [
    "assignment deadline tracker",
    "college homework countdown",
    "lab submission tracker offline",
  ],
  alternates: { canonical: "/tools/assignment-deadline-tracker" },
};

export default function AssignmentDeadlineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
