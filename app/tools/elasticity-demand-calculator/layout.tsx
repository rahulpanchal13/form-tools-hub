import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Price Elasticity of Demand Calculator",
  description:
    "Calculate Price Elasticity of Demand (Midpoint / Arc Elasticity) and classify Elastic, Inelastic, or Unitary Elastic goods for Economics & Commerce.",
  keywords: [
    "price elasticity of demand calculator",
    "midpoint arc elasticity economics",
    "elastic inelastic unitary demand",
  ],
  alternates: { canonical: "/tools/elasticity-demand-calculator" },
  openGraph: {
    title: "Price Elasticity of Demand Calculator",
    description: "Calculate Price Elasticity of Demand (Midpoint / Arc Elasticity) and classify Elastic, Inelastic, or Unitary Elastic goods for Economics & Commerce.",
    url: "/tools/elasticity-demand-calculator",
    type: "website",
  },
};

export default function ElasticityDemandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
