import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English & Gujarati Typing Speed Test (WPM) — GSSSB & Clerk Exam",
  description:
    "Practice English and Gujarati typing speed test (1 min, 2 min, 5 min) with live WPM and accuracy percentage for GSSSB, Clerk, and High Court exams.",
  keywords: [
    "gujarati typing test online",
    "english typing speed test wpm",
    "gsssb typing practice",
    "clerk exam typing test",
  ],
  alternates: { canonical: "/tools/typing-test" },
  openGraph: {
    title: "English & Gujarati Typing Speed Test (WPM) — GSSSB & Clerk Exam",
    description: "Practice English and Gujarati typing speed test (1 min, 2 min, 5 min) with live WPM and accuracy percentage for GSSSB, Clerk, and High Court exams.",
    url: "/tools/typing-test",
    type: "website",
  },
};

export default function TypingTestLayout({ children }: { children: React.ReactNode }) {
  return children;
}
