import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capacitor & Coulomb's Law Calculator | FormSeva Hub",
  description:
    "Solve Class 12, JEE, and NEET Electrostatics problems: Coulomb Force (F = kq1q2/r²), Series & Parallel Capacitors, and Stored Energy (½CV²).",
  keywords: [
    "coulombs law calculator physics",
    "series parallel capacitor calculator",
    "capacitor stored energy calculator",
    "jee neet electrostatics calculator",
  ],
  alternates: { canonical: "/tools/capacitor-coulomb-calculator" },
};

export default function CapacitorCoulombLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
