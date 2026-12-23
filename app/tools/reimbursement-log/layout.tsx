import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Event & Hackathon Expense Claim Log | FormSeva Hub",
  description:
    "Record travel, food, and registration bills for Hackathons, Industrial Visits, or NCC camps and export a clean Reimbursement Claim CSV or PDF.",
  keywords: [
    "college event expense reimbursement log",
    "hackathon travel claim sheet pdf",
    "industrial visit expense tracker student",
  ],
  alternates: { canonical: "/tools/reimbursement-log" },
};

export default function ReimbursementLogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
