import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hostel & Group Project Expense Splitter (Who Pays Whom) | FormSeva Hub",
  description:
    "Split hostel mess, college trip, or group project expenses equally and calculate exact who-pays-whom settlements in seconds.",
  keywords: [
    "group expense splitter online",
    "hostel roommate bill splitter",
    "who pays whom calculator",
    "college trip expense split calculator",
  ],
  alternates: { canonical: "/tools/expense-splitter" },
};

export default function ExpenseSplitterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
