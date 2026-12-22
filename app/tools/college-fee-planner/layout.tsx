import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Higher Education Inflation & College Fee Planner | FormSeva Hub",
  description:
    "Calculate future college or abroad degree fees with education inflation (8–10%) and see how much monthly saving is needed.",
  keywords: [
    "education inflation calculator india",
    "future college fee calculator",
    "higher study savings planner",
    "education goal sip calculator",
  ],
  alternates: { canonical: "/tools/college-fee-planner" },
};

export default function CollegeFeePlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
