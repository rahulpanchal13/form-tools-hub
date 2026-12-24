import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aptitude Helper (Profit/Loss, SI/CI & Speed-Time)",
  description:
    "Solve Profit & Loss %, Simple vs Compound Interest, and Speed-Distance-Time problems instantly for SSC, Bank, GPSC, and placement aptitude tests.",
  keywords: [
    "profit and loss percentage calculator",
    "simple and compound interest calculator",
    "speed distance time calculator",
    "aptitude formula calculator for placements",
  ],
  alternates: { canonical: "/tools/aptitude-calculator" },
  openGraph: {
    title: "Aptitude Helper (Profit/Loss, SI/CI & Speed-Time)",
    description: "Solve Profit & Loss %, Simple vs Compound Interest, and Speed-Distance-Time problems instantly for SSC, Bank, GPSC, and placement aptitude tests.",
    url: "/tools/aptitude-calculator",
    type: "website",
  },
};

export default function AptitudeCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
