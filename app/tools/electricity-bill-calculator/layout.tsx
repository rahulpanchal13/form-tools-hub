import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hostel & PG Electricity Bill Split Calculator",
  description:
    "Calculate total electricity bill from Previous & Current meter units (kWh), per-unit rate, fixed charges, and split equally among roommates.",
  keywords: [
    "electricity bill calculator from meter reading",
    "hostel room electricity split calculator",
    "pg unit bill calculator india",
    "roommate light bill splitter",
  ],
  alternates: { canonical: "/tools/electricity-bill-calculator" },
  openGraph: {
    title: "Hostel & PG Electricity Bill Split Calculator",
    description: "Calculate total electricity bill from Previous & Current meter units (kWh), per-unit rate, fixed charges, and split equally among roommates.",
    url: "/tools/electricity-bill-calculator",
    type: "website",
  },
};

export default function ElectricityBillLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
