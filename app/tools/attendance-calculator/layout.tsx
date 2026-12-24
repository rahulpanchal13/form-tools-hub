import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "75% Attendance Calculator (Bunk & Required Classes)",
  description:
    "Calculate how many classes you must attend to reach 75% attendance or how many lectures you can safely bunk in college. Instant, free, and mobile-friendly.",
  keywords: [
    "75 attendance calculator",
    "bunk calculator",
    "college attendance percentage calculator",
    "how many classes to attend for 75 percent",
    "gtu attendance calculator",
  ],
  alternates: { canonical: "/tools/attendance-calculator" },
  openGraph: {
    title: "75% Attendance Calculator (Bunk & Required Classes)",
    description: "Calculate how many classes you must attend to reach 75% attendance or how many lectures you can safely bunk in college. Instant, free, and mobile-friendly.",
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
