import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blackbody Radiation (Stefan & Wien's Law) Calculator",
  description:
    "Calculate Wien's Displacement Peak Wavelength (λm·T = b) and Stefan-Boltzmann Radiated Power (P = eσAT⁴) for Physics & Thermal Engineering.",
  keywords: [
    "wiens displacement law calculator",
    "stefan boltzmann radiation power calculator",
    "blackbody radiation peak wavelength",
    "jee neet thermal physics calculator",
  ],
  alternates: { canonical: "/tools/blackbody-radiation-calculator" },
  openGraph: {
    title: "Blackbody Radiation (Stefan & Wien's Law) Calculator",
    description: "Calculate Wien's Displacement Peak Wavelength (λm·T = b) and Stefan-Boltzmann Radiated Power (P = eσAT⁴) for Physics & Thermal Engineering.",
    url: "/tools/blackbody-radiation-calculator",
    type: "website",
  },
};

export default function BlackbodyRadiationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
