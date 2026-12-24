import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Civil Surveying HI & Reduced Level (RL) Calculator",
  description:
    "Calculate Height of Instrument (HI = BM + BS) and Reduced Levels (RL = HI - FS) for Civil Engineering Surveying & Levelling labs.",
  keywords: [
    "surveying reduced level rl calculator",
    "height of instrument hi leveling",
    "civil engineering surveying lab",
  ],
  alternates: { canonical: "/tools/surveying-rl-level-calculator" },
  openGraph: {
    title: "Civil Surveying HI & Reduced Level (RL) Calculator",
    description: "Calculate Height of Instrument (HI = BM + BS) and Reduced Levels (RL = HI - FS) for Civil Engineering Surveying & Levelling labs.",
    url: "/tools/surveying-rl-level-calculator",
    type: "website",
  },
};

export default function SurveyingRlLevelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
