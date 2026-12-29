import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subject-Wise 75% Attendance Calculator (Bunk & Required Classes)",
  description:
    "Subject-wise 75% Attendance Calculator for college students. Track attended vs total lectures per subject and overall, and see classes to attend or safely miss.",
  keywords: [
    "subject wise 75 attendance calculator",
    "75 attendance calculator",
    "bunk calculator",
    "college attendance percentage calculator",
    "how many classes to attend for 75 percent",
  ],
  alternates: { canonical: "/tools/attendance-calculator" },
  openGraph: {
    title: "Subject-Wise 75% Attendance Calculator (Bunk & Required Classes)",
    description:
      "Subject-wise 75% Attendance Calculator for college students. Track attended vs total lectures per subject and overall, and see classes to attend or safely miss.",
    url: "/tools/attendance-calculator",
    type: "website",
  },
};

export default function AttendanceCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
