import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kepler's Third Law & Orbital Period Calculator",
  description:
    "Calculate Planetary or Satellite Orbital Period T (T² = 4π²r³/GM) and Orbital Speed from Semi-Major Axis r and Central Mass M.",
  keywords: [
    "keplers third law calculator",
    "orbital period t2 r3 calculator",
    "satellite orbital period physics",
  ],
  alternates: { canonical: "/tools/kepler-orbit-calculator" },
  openGraph: {
    title: "Kepler's Third Law & Orbital Period Calculator",
    description: "Calculate Planetary or Satellite Orbital Period T (T² = 4π²r³/GM) and Orbital Speed from Semi-Major Axis r and Central Mass M.",
    url: "/tools/kepler-orbit-calculator",
    type: "website",
  },
};

export default function KeplerOrbitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
