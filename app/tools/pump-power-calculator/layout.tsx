import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hydraulic Pump Power & Head Calculator",
  description:
    "Calculate Hydraulic Water Power (ρgQH) and Motor Shaft Power (kW & HP) from Flow Rate Q, Total Head H, and Pump Efficiency η for Fluid Mechanics.",
  keywords: [
    "hydraulic pump power calculator",
    "shaft power kw hp fluid mechanics",
    "centrifugal pump head flow rate",
  ],
  alternates: { canonical: "/tools/pump-power-calculator" },
  openGraph: {
    title: "Hydraulic Pump Power & Head Calculator",
    description: "Calculate Hydraulic Water Power (ρgQH) and Motor Shaft Power (kW & HP) from Flow Rate Q, Total Head H, and Pump Efficiency η for Fluid Mechanics.",
    url: "/tools/pump-power-calculator",
    type: "website",
  },
};

export default function PumpPowerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
