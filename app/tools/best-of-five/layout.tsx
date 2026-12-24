import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best of 5 & PCM/PCB Percentage Calculator (10th / 12th)",
  description:
    "Calculate your Overall %, Best of 5 Subjects %, and PCM / PCB percentage from 10th or 12th Board (CBSE, GSEB, ICSE) marks instantly.",
  keywords: [
    "best of 5 percentage calculator class 10 12",
    "cbse best of 5 calculator",
    "pcm pcb percentage calculator 12th",
    "gseb board percentage calculator",
  ],
  alternates: { canonical: "/tools/best-of-five" },
  openGraph: {
    title: "Best of 5 & PCM/PCB Percentage Calculator (10th / 12th)",
    description: "Calculate your Overall %, Best of 5 Subjects %, and PCM / PCB percentage from 10th or 12th Board (CBSE, GSEB, ICSE) marks instantly.",
    url: "/tools/best-of-five",
    type: "website",
  },
};

export default function BestOfFiveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
