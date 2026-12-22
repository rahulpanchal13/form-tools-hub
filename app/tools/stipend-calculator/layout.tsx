import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internship Stipend & Part-Time Pay Calculator | FormSeva Hub",
  description:
    "Calculate your daily rate, hourly rate, and 3/6/12-month total earnings from your monthly internship stipend or part-time student job.",
  keywords: [
    "internship stipend calculator india",
    "student hourly pay calculator",
    "6 month internship total stipend",
    "part time pay calculator",
  ],
  alternates: { canonical: "/tools/stipend-calculator" },
};

export default function StipendCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
