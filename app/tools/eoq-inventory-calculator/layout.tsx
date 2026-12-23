import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EOQ (Economic Order Quantity) & Reorder Level Calc | FormSeva Hub",
  description:
    "Calculate Economic Order Quantity (EOQ = √(2DS/H)), Total Ordering & Holding Cost, Number of Orders, and Reorder Level for Cost Accounting & MBA.",
  keywords: [
    "eoq calculator economic order quantity",
    "reorder level safety stock calculator",
    "cost accounting inventory ca bcom",
  ],
  alternates: { canonical: "/tools/eoq-inventory-calculator" },
};

export default function EoqInventoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
