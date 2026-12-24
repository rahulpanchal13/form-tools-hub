import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markup vs Margin & Successive Discount Calculator",
  description:
    "Calculate net price after successive trade discounts (e.g. 10% + 5%) and convert between Cost Markup % and Gross Profit Margin % for Commerce.",
  keywords: [
    "markup vs margin calculator",
    "successive trade discount calculator",
    "business mathematics bcom",
  ],
  alternates: { canonical: "/tools/markup-margin-discount-calc" },
  openGraph: {
    title: "Markup vs Margin & Successive Discount Calculator",
    description: "Calculate net price after successive trade discounts (e.g. 10% + 5%) and convert between Cost Markup % and Gross Profit Margin % for Commerce.",
    url: "/tools/markup-margin-discount-calc",
    type: "website",
  },
};

export default function MarkupMarginDiscountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
