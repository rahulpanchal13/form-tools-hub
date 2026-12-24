import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calorimetry & Thermal Conduction (Q = mcΔT) Calc",
  description:
    "Calculate Calorimetry Equilibrium Mixing Temperature (m1c1T1 + m2c2T2) and Steady-State Heat Conduction Rate dQ/dt = kAΔT/L.",
  keywords: [
    "calorimetry mixing temperature calculator",
    "thermal conduction heat flow calculator",
    "q = mc delta t physics",
  ],
  alternates: { canonical: "/tools/calorimetry-conduction-calculator" },
  openGraph: {
    title: "Calorimetry & Thermal Conduction (Q = mcΔT) Calc",
    description: "Calculate Calorimetry Equilibrium Mixing Temperature (m1c1T1 + m2c2T2) and Steady-State Heat Conduction Rate dQ/dt = kAΔT/L.",
    url: "/tools/calorimetry-conduction-calculator",
    type: "website",
  },
};

export default function CalorimetryConductionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
