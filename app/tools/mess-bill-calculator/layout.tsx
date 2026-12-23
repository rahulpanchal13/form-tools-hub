import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hostel Mess & Tiffin Skip Bill Calculator | FormSeva Hub",
  description:
    "Calculate your monthly Hostel Mess or PG Tiffin bill after deducting skipped days/meals during home visits or vacations.",
  keywords: [
    "hostel mess bill calculator",
    "tiffin skip refund calculator",
    "pg mess rebate calculator",
    "student mess monthly bill estimator",
  ],
  alternates: { canonical: "/tools/mess-bill-calculator" },
};

export default function MessBillLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
