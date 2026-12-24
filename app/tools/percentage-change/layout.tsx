import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mock Test & Marks Improvement (% Change) Calculator",
  description:
    "Calculate exact percentage increase, percentage decrease, and marks difference between two test scores or semester results.",
  keywords: [
    "percentage change calculator",
    "percentage increase decrease calculator",
    "mock test score improvement calculator",
    "marks comparison calculator",
  ],
  alternates: { canonical: "/tools/percentage-change" },
  openGraph: {
    title: "Mock Test & Marks Improvement (% Change) Calculator",
    description: "Calculate exact percentage increase, percentage decrease, and marks difference between two test scores or semester results.",
    url: "/tools/percentage-change",
    type: "website",
  },
};

export default function PercentageChangeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
