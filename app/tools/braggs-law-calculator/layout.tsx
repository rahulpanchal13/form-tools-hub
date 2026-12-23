import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bragg's Law (2d sinθ = nλ) & Crystal Diffraction | FormSeva Hub",
  description:
    "Calculate Bragg Diffraction Angle θ and maximum observable diffraction order n_max from interplanar spacing d and X-ray wavelength λ.",
  keywords: [
    "braggs law calculator 2d sin theta",
    "x ray diffraction crystal physics",
    "solid state physics calculator",
  ],
  alternates: { canonical: "/tools/braggs-law-calculator" },
};

export default function BraggsLawLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
