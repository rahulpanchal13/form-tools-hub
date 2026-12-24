import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mock Test Section & Lap Stopwatch (Speed Tracker)",
  description:
    "Track time per question or section while solving Maths, Reasoning, or Coding mock tests with an instant Lap Stopwatch and average time calculator.",
  keywords: [
    "mock test lap stopwatch online",
    "time per question stopwatch",
    "ssc neet speed practice timer",
    "online lap timer for students",
  ],
  alternates: { canonical: "/tools/mock-stopwatch" },
  openGraph: {
    title: "Mock Test Section & Lap Stopwatch (Speed Tracker)",
    description: "Track time per question or section while solving Maths, Reasoning, or Coding mock tests with an instant Lap Stopwatch and average time calculator.",
    url: "/tools/mock-stopwatch",
    type: "website",
  },
};

export default function MockStopwatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
