import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RLC Series Resonance & Q-Factor Calculator",
  description:
    "Calculate Resonant Frequency (f₀), Quality Factor (Q), Bandwidth (Δf), and Half-Power Frequencies (f₁, f₂) for Series RLC circuits.",
  keywords: [
    "rlc resonance calculator",
    "quality factor bandwidth calculator",
    "series rlc circuit engineering",
  ],
  alternates: { canonical: "/tools/rlc-resonance-calculator" },
  openGraph: {
    title: "RLC Series Resonance & Q-Factor Calculator",
    description: "Calculate Resonant Frequency (f₀), Quality Factor (Q), Bandwidth (Δf), and Half-Power Frequencies (f₁, f₂) for Series RLC circuits.",
    url: "/tools/rlc-resonance-calculator",
    type: "website",
  },
};

export default function RlcResonanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
