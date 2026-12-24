import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gold Jewellery Bill Calculator (22K / 24K + Making + GST)",
  description:
    "Estimate your total Gold Jewellery Bill before buying: enter 22K/24K/18K gold rate, weight in grams, making charges (% or ₹), 3% GST, and old gold exchange value.",
  keywords: [
    "gold jewellery bill calculator",
    "gold rate today 22k 24k calculator",
    "making charges gst gold bill india",
    "old gold exchange value calculator",
  ],
  alternates: { canonical: "/tools/gold-jewellery-bill-calculator" },
  openGraph: {
    title: "Gold Jewellery Bill Calculator (22K / 24K + Making + GST)",
    description: "Estimate your total Gold Jewellery Bill before buying: enter 22K/24K/18K gold rate, weight in grams, making charges (% or ₹), 3% GST, and old gold exchange value.",
    url: "/tools/gold-jewellery-bill-calculator",
    type: "website",
  },
};

export default function GoldJewelleryBillLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
