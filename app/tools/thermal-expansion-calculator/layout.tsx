import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thermal Expansion (Linear, Area & Volume) Calculator",
  description:
    "Calculate Linear (ΔL = αLΔT), Area (ΔA = 2αAΔT), and Volumetric Thermal Expansion (ΔV = 3αVΔT) for Physics and Mechanical/Civil Engineering.",
  keywords: [
    "thermal expansion linear area volume calculator",
    "delta l alpha l delta t",
    "mechanical engineering thermal expansion",
  ],
  alternates: { canonical: "/tools/thermal-expansion-calculator" },
  openGraph: {
    title: "Thermal Expansion (Linear, Area & Volume) Calculator",
    description: "Calculate Linear (ΔL = αLΔT), Area (ΔA = 2αAΔT), and Volumetric Thermal Expansion (ΔV = 3αVΔT) for Physics and Mechanical/Civil Engineering.",
    url: "/tools/thermal-expansion-calculator",
    type: "website",
  },
};

export default function ThermalExpansionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
