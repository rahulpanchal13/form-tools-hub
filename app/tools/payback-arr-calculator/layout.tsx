import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payback Period & ARR Capital Budgeting Calc | FormSeva Hub",
  description:
    "Calculate Project Payback Period (years) and Accounting Rate of Return (ARR %) from Initial Investment and Annual Cash Inflows for BBA, MBA & CA.",
  keywords: [
    "payback period calculator",
    "accounting rate of return arr calculator",
    "capital budgeting finance",
  ],
  alternates: { canonical: "/tools/payback-arr-calculator" },
};

export default function PaybackArrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
