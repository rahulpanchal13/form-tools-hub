import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multi-Product Composite Break-Even Calculator",
  description:
    "Compute Weighted Average Contribution Margin and Composite Break-Even Units for a 2-product sales mix in Cost Accounting & MBA.",
  keywords: [
    "multi product break even calculator",
    "weighted contribution margin sales mix",
    "cost accounting composite bep",
  ],
  alternates: { canonical: "/tools/composite-breakeven-calculator" },
  openGraph: {
    title: "Multi-Product Composite Break-Even Calculator",
    description: "Compute Weighted Average Contribution Margin and Composite Break-Even Units for a 2-product sales mix in Cost Accounting & MBA.",
    url: "/tools/composite-breakeven-calculator",
    type: "website",
  },
};

export default function CompositeBreakevenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
