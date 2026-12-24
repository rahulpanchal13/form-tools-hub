import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bond Price & Approx YTM Calculator",
  description:
    "Calculate Current Yield, Approximate Yield to Maturity (YTM), and Present Value Bond Price from Face Value, Coupon Rate, and Market Price.",
  keywords: [
    "bond ytm calculator",
    "yield to maturity approximate formula",
    "bond valuation finance students",
  ],
  alternates: { canonical: "/tools/bond-ytm-calculator" },
  openGraph: {
    title: "Bond Price & Approx YTM Calculator",
    description: "Calculate Current Yield, Approximate Yield to Maturity (YTM), and Present Value Bond Price from Face Value, Coupon Rate, and Market Price.",
    url: "/tools/bond-ytm-calculator",
    type: "website",
  },
};

export default function BondYtmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
