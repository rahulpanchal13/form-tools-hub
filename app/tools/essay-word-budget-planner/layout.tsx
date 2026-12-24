import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UPSC & Essay Word-Budget Section Planner",
  description:
    "Split your target essay word count (e.g., 1000 or 1500 words) into balanced Introduction, Body Paragraphs, and Conclusion budgets for UPSC & University exams.",
  keywords: [
    "essay word budget planner",
    "upsc mains essay structure words",
    "paragraph word count allocator",
  ],
  alternates: { canonical: "/tools/essay-word-budget-planner" },
  openGraph: {
    title: "UPSC & Essay Word-Budget Section Planner",
    description: "Split your target essay word count (e.g., 1000 or 1500 words) into balanced Introduction, Body Paragraphs, and Conclusion budgets for UPSC & University exams.",
    url: "/tools/essay-word-budget-planner",
    type: "website",
  },
};

export default function EssayWordBudgetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
