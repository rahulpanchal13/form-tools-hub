import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Market Equilibrium & Consumer/Producer Surplus",
  description:
    "Solve Linear Demand P = a - bQ and Supply P = c + dQ to find Equilibrium Price P*, Quantity Q*, Consumer Surplus, and Producer Surplus.",
  keywords: [
    "consumer surplus producer surplus calculator",
    "market equilibrium demand supply calculator",
    "microeconomics commerce calculator",
  ],
  alternates: { canonical: "/tools/market-surplus-calculator" },
  openGraph: {
    title: "Market Equilibrium & Consumer/Producer Surplus",
    description: "Solve Linear Demand P = a - bQ and Supply P = c + dQ to find Equilibrium Price P*, Quantity Q*, Consumer Surplus, and Producer Surplus.",
    url: "/tools/market-surplus-calculator",
    type: "website",
  },
};

export default function MarketSurplusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
