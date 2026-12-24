import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Countdown & Study Pomodoro Timer — Free Online",
  description:
    "Track days remaining until your GPSC, OJAS, SSC, UPSC, or NEET exam and boost study focus with a 25/50-min Pomodoro timer.",
  keywords: [
    "exam countdown timer",
    "pomodoro study timer online",
    "days left for exam",
    "student focus timer",
  ],
  alternates: { canonical: "/tools/study-timer" },
  openGraph: {
    title: "Exam Countdown & Study Pomodoro Timer — Free Online",
    description: "Track days remaining until your GPSC, OJAS, SSC, UPSC, or NEET exam and boost study focus with a 25/50-min Pomodoro timer.",
    url: "/tools/study-timer",
    type: "website",
  },
};

export default function StudyTimerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
