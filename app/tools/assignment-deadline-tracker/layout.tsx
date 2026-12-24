import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assignment & Lab Deadline Countdown Tracker",
  description:
    "Track college assignments, practical files, and project submission deadlines offline with live Days-Left / Overdue countdown badges.",
  keywords: [
    "assignment deadline tracker",
    "college homework countdown",
    "lab submission tracker offline",
  ],
  alternates: { canonical: "/tools/assignment-deadline-tracker" },
  openGraph: {
    title: "Assignment & Lab Deadline Countdown Tracker",
    description: "Track college assignments, practical files, and project submission deadlines offline with live Days-Left / Overdue countdown badges.",
    url: "/tools/assignment-deadline-tracker",
    type: "website",
  },
};

export default function AssignmentDeadlineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
