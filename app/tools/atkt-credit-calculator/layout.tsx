import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Semester Credit & Backlog / ATKT Checker",
  description:
    "Calculate total credits, earned vs backlog/ATKT credits, and promotion eligibility percentage for GTU, engineering, and university credit systems.",
  keywords: [
    "atkt backlog credit calculator",
    "gtu credit detention checker",
    "semester earned credit percentage calculator",
    "college promotion eligibility credits",
  ],
  alternates: { canonical: "/tools/atkt-credit-calculator" },
  openGraph: {
    title: "Semester Credit & Backlog / ATKT Checker",
    description: "Calculate total credits, earned vs backlog/ATKT credits, and promotion eligibility percentage for GTU, engineering, and university credit systems.",
    url: "/tools/atkt-credit-calculator",
    type: "website",
  },
};

export default function AtktCreditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
