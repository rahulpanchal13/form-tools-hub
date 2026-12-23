import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stress, Strain & Young's Modulus Calculator | FormSeva Hub",
  description:
    "Calculate Tensile Stress (F/A), Longitudinal Strain (ΔL/L), Young's Modulus (Y = σ/ε), and Elastic Potential Energy Density for Physics & Engineering.",
  keywords: [
    "youngs modulus stress strain calculator",
    "tensile stress strain physics calculator",
    "elastic potential energy density",
    "mechanics of solids calculator",
  ],
  alternates: { canonical: "/tools/elasticity-modulus-calculator" },
};

export default function ElasticityModulusLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
