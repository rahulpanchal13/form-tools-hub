import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Three-Phase AC Power & Star-Delta Converter",
  description:
    "Calculate Three-Phase Active (kW), Reactive (kVAR), and Apparent Power (kVA) plus Star (Y) ↔ Delta (Δ) equal/unequal resistor conversions.",
  keywords: [
    "3 phase power calculator kw kva kvar",
    "star delta resistor conversion calculator",
    "electrical engineering ac power",
  ],
  alternates: { canonical: "/tools/three-phase-power-calculator" },
  openGraph: {
    title: "Three-Phase AC Power & Star-Delta Converter",
    description: "Calculate Three-Phase Active (kW), Reactive (kVAR), and Apparent Power (kVA) plus Star (Y) ↔ Delta (Δ) equal/unequal resistor conversions.",
    url: "/tools/three-phase-power-calculator",
    type: "website",
  },
};

export default function ThreePhasePowerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
