import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Market Equilibrium & Consumer/Producer Surplus | FormSeva Hub",
  description:
    "Solve Linear Demand P = a - bQ and Supply P = c + dQ to find Equilibrium Price P*, Quantity Q*, Consumer Surplus, and Producer Surplus.",
  keywords: [
    "consumer surplus producer surplus calculator",
    "market equilibrium demand supply calculator",
    "microeconomics commerce calculator",
  ],
  alternates: { canonical: "/tools/market-surplus-calculator" },
};

export default function MarketSurplusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
