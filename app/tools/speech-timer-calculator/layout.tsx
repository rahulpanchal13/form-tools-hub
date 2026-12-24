import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seminar & Viva Speech Time Calculator",
  description:
    "Paste your seminar, viva, or elocution speech script to calculate exact speaking time at Slow, Normal, and Fast pace plus recommended slides.",
  keywords: [
    "speech time calculator from words",
    "seminar presentation duration calculator",
    "viva script reading time calculator",
    "words to minutes speaking calculator",
  ],
  alternates: { canonical: "/tools/speech-timer-calculator" },
  openGraph: {
    title: "Seminar & Viva Speech Time Calculator",
    description: "Paste your seminar, viva, or elocution speech script to calculate exact speaking time at Slow, Normal, and Fast pace plus recommended slides.",
    url: "/tools/speech-timer-calculator",
    type: "website",
  },
};

export default function SpeechTimerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
