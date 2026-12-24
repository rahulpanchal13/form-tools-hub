import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wave, Frequency & Photon Energy Calculator",
  description:
    "Calculate Wavelength λ, Frequency f, Time Period T, and Photon Energy E = hc/λ (in Joules and eV) from wave speed v = fλ for Physics & Chemistry.",
  keywords: [
    "wavelength frequency calculator physics",
    "photon energy e hc lambda calculator",
    "wave speed v f lambda calculator",
    "ev to joules photon energy",
  ],
  alternates: { canonical: "/tools/wave-frequency-calculator" },
  openGraph: {
    title: "Wave, Frequency & Photon Energy Calculator",
    description: "Calculate Wavelength λ, Frequency f, Time Period T, and Photon Energy E = hc/λ (in Joules and eV) from wave speed v = fλ for Physics & Chemistry.",
    url: "/tools/wave-frequency-calculator",
    type: "website",
  },
};

export default function WaveFrequencyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
