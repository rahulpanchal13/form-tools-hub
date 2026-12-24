import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fluid Pressure, Continuity & Efflux Calculator",
  description:
    "Solve Fluid Mechanics numericals: Hydrostatic Pressure (P = P0 + ρgh), Continuity Equation (A1v1 = A2v2), and Torricelli Efflux Speed (v = √2gh).",
  keywords: [
    "fluid pressure rho g h calculator",
    "continuity equation a1v1 a2v2 calculator",
    "torricelli efflux velocity calculator",
    "jee neet fluid mechanics calculator",
  ],
  alternates: { canonical: "/tools/fluid-mechanics-calculator" },
  openGraph: {
    title: "Fluid Pressure, Continuity & Efflux Calculator",
    description: "Solve Fluid Mechanics numericals: Hydrostatic Pressure (P = P0 + ρgh), Continuity Equation (A1v1 = A2v2), and Torricelli Efflux Speed (v = √2gh).",
    url: "/tools/fluid-mechanics-calculator",
    type: "website",
  },
};

export default function FluidMechanicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
