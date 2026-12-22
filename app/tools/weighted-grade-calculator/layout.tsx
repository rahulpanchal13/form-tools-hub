import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Weighted Course Grade Calculator (Assignment + Midsem + Final) | FormSeva Hub",
  description:
    "Calculate your weighted course percentage from Assignments, Labs, Mid-Sem, and Final Exam weights instantly.",
  keywords: [
    "weighted grade calculator college",
    "assignment midsem final grade calculator",
    "course percentage calculator",
    "college weighted average calculator",
  ],
  alternates: { canonical: "/tools/weighted-grade-calculator" },
};

export default function WeightedGradeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
