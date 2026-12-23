import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inductor Coupling & Energy (½LI²) Calculator | FormSeva Hub",
  description:
    "Calculate Mutual Inductance M = k√(L1·L2), Series/Parallel Coupled Inductance (Aiding & Opposing), and Stored Magnetic Energy ½LI² for Engineering & Physics.",
  keywords: [
    "inductor coupling calculator",
    "mutual inductance calculator",
    "stored energy in inductor 1/2 LI^2",
    "series aiding opposing inductance",
  ],
  alternates: { canonical: "/tools/inductor-coupling-calculator" },
};

export default function InductorCouplingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
