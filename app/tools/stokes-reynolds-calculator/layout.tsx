import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stokes' Law & Reynolds Number Calculator | FormSeva Hub",
  description:
    "Calculate Stokes Drag Force (6πηrv), Terminal Velocity (vt), and Reynolds Number (Re = ρvD/η) to classify Laminar vs Turbulent fluid flow.",
  keywords: [
    "stokes law terminal velocity calculator",
    "reynolds number laminar turbulent calculator",
    "viscosity fluid mechanics calculator",
  ],
  alternates: { canonical: "/tools/stokes-reynolds-calculator" },
};

export default function StokesReynoldsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
