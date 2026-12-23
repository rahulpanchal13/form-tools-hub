import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Placement Job Offer A vs B Comparator | FormSeva Hub",
  description:
    "Compare two final-year placement or internship job offers side-by-side: Base Salary, Joining Bonus, Relocation, and Monthly Rent/Commute Savings.",
  keywords: [
    "job offer comparison calculator india",
    "ctc vs in hand offer comparator",
    "placement offer a vs b calculator",
  ],
  alternates: { canonical: "/tools/offer-compare-calculator" },
};

export default function OfferCompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
