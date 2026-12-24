import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AC Circuit, RLC Impedance & Resonance Calculator",
  description:
    "Calculate Inductive Reactance XL, Capacitive Reactance XC, Series RLC Impedance Z, Resonant Frequency f₀, Power Factor cosφ, and RMS/Peak Voltage.",
  keywords: [
    "rlc impedance calculator physics",
    "resonant frequency calculator 1 2pi sqrt lc",
    "inductive capacitive reactance xl xc",
    "rms to peak voltage calculator",
  ],
  alternates: { canonical: "/tools/ac-circuit-calculator" },
  openGraph: {
    title: "AC Circuit, RLC Impedance & Resonance Calculator",
    description: "Calculate Inductive Reactance XL, Capacitive Reactance XC, Series RLC Impedance Z, Resonant Frequency f₀, Power Factor cosφ, and RMS/Peak Voltage.",
    url: "/tools/ac-circuit-calculator",
    type: "website",
  },
};

export default function AcCircuitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
