import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Days Between Two Dates & Exam Gap Calculator | FormSeva Hub",
  description:
    "Calculate exact years, months, weeks, and total days between any two dates for exam study gaps, internship duration, and eligibility checks.",
  keywords: [
    "days between two dates calculator",
    "exam gap days calculator",
    "date difference calculator years months days",
    "internship duration calculator",
  ],
  alternates: { canonical: "/tools/date-difference" },
};

export default function DateDifferenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
