import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mock Test & Marks Improvement (% Change) Calculator | FormSeva Hub",
  description:
    "Calculate exact percentage increase, percentage decrease, and marks difference between two test scores or semester results.",
  keywords: [
    "percentage change calculator",
    "percentage increase decrease calculator",
    "mock test score improvement calculator",
    "marks comparison calculator",
  ],
  alternates: { canonical: "/tools/percentage-change" },
};

export default function PercentageChangeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
