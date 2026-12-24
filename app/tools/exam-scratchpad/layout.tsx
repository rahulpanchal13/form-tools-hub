import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offline Study Scratchpad & Rough Notes",
  description:
    "Distraction-free offline scratchpad for rough numericals, formulas, and quick study notes — auto-saved in your browser with 1-click copy or clear.",
  keywords: [
    "online rough work scratchpad student",
    "offline study notepad browser",
    "quick math rough pad",
  ],
  alternates: { canonical: "/tools/exam-scratchpad" },
  openGraph: {
    title: "Offline Study Scratchpad & Rough Notes",
    description: "Distraction-free offline scratchpad for rough numericals, formulas, and quick study notes — auto-saved in your browser with 1-click copy or clear.",
    url: "/tools/exam-scratchpad",
    type: "website",
  },
};

export default function ExamScratchpadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
