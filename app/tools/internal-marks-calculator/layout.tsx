import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internal & External Passing Marks Calculator (Out of 75 & 100)",
  description:
    "Free Internal & External Passing Marks Calculator for college semester exams (out of 75 or 100). Find minimum external exam marks needed to pass or score A/B grades in GTU & colleges.",
  keywords: [
    "internal passing marks",
    "external exam marks",
    "passing marks out of 75 in college",
    "pass mark for 100 in semester exam",
    "gtu passing marks calculator",
  ],
  alternates: { canonical: "/tools/internal-marks-calculator" },
  openGraph: {
    title: "Internal & External Passing Marks Calculator (Out of 75 & 100)",
    description:
      "Free Internal & External Passing Marks Calculator for college semester exams (out of 75 or 100). Find minimum external exam marks needed to pass or score A/B grades in GTU & colleges.",
    url: "/tools/internal-marks-calculator",
    type: "website",
  },
};

export default function InternalMarksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
