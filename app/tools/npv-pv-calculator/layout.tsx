import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NPV & Present Value (PV) Calculator | FormSeva Hub",
  description:
    "Calculate Net Present Value (NPV) and Discounted Cash Flows from Initial Outlay, Discount Rate %, and annual cash inflows for BBA & MBA Finance.",
  keywords: [
    "npv net present value calculator",
    "discounted cash flow pv calculator",
    "bba mba financial management calculator",
  ],
  alternates: { canonical: "/tools/npv-pv-calculator" },
};

export default function NpvPvLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
