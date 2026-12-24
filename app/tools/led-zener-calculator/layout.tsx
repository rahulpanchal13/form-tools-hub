import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LED Series Resistor & Power Calculator",
  description:
    "Calculate exact LED current-limiting series resistor R = (Vs - Vf)/If and power dissipation in mW for Electronics & Arduino projects.",
  keywords: [
    "led series resistor calculator",
    "current limiting resistor arduino",
    "electronics led resistor ohm",
  ],
  alternates: { canonical: "/tools/led-zener-calculator" },
  openGraph: {
    title: "LED Series Resistor & Power Calculator",
    description: "Calculate exact LED current-limiting series resistor R = (Vs - Vf)/If and power dissipation in mW for Electronics & Arduino projects.",
    url: "/tools/led-zener-calculator",
    type: "website",
  },
};

export default function LedZenerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
