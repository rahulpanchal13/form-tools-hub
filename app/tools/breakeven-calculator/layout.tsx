import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Break-Even Point & Profit Margin Calculator",
  description:
    "Calculate Break-Even Units, Break-Even Revenue, Contribution Margin, and Profit Margin % for B.Com, BBA, MBA, and Economics students.",
  keywords: [
    "break even point calculator units revenue",
    "contribution margin ratio calculator",
    "bba mba cost accounting calculator",
  ],
  alternates: { canonical: "/tools/breakeven-calculator" },
  openGraph: {
    title: "Break-Even Point & Profit Margin Calculator",
    description: "Calculate Break-Even Units, Break-Even Revenue, Contribution Margin, and Profit Margin % for B.Com, BBA, MBA, and Economics students.",
    url: "/tools/breakeven-calculator",
    type: "website",
  },
};

export default function BreakevenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
