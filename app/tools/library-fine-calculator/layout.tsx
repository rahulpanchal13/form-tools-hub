import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Library Book Due-Date & Fine Tracker | FormSeva Hub",
  description:
    "Track issued college library books, due dates, days remaining, and overdue late fines (₹/day) locally in your browser — never pay library late fees again.",
  keywords: [
    "library book due date tracker",
    "college library late fine calculator",
    "book return reminder student",
    "library overdue fine calculator",
  ],
  alternates: { canonical: "/tools/library-fine-calculator" },
};

export default function LibraryFineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
