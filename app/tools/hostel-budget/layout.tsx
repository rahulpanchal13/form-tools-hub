import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hostel & PG Monthly Student Budget Tracker",
  description:
    "Track your monthly pocket money, mess bills, PG rent, books, and daily travel expenses in your browser. See your safe daily spend limit instantly.",
  keywords: [
    "student budget tracker online",
    "hostel expense tracker free",
    "pg student monthly budget calculator",
    "pocket money expense tracker",
  ],
  alternates: { canonical: "/tools/hostel-budget" },
  openGraph: {
    title: "Hostel & PG Monthly Student Budget Tracker",
    description: "Track your monthly pocket money, mess bills, PG rent, books, and daily travel expenses in your browser. See your safe daily spend limit instantly.",
    url: "/tools/hostel-budget",
    type: "website",
  },
};

export default function HostelBudgetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
