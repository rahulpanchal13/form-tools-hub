import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wave Optics (YDSE & Diffraction Grating) Calculator",
  description:
    "Calculate Young's Double Slit fringe width (β = λD/d) and Diffraction Grating angle (d sinθ = nλ) for Class 12 Physics, JEE, and NEET.",
  keywords: [
    "ydse fringe width calculator",
    "diffraction grating angle calculator",
    "wave optics physics calculator",
  ],
  alternates: { canonical: "/tools/interference-diffraction-calculator" },
  openGraph: {
    title: "Wave Optics (YDSE & Diffraction Grating) Calculator",
    description: "Calculate Young's Double Slit fringe width (β = λD/d) and Diffraction Grating angle (d sinθ = nλ) for Class 12 Physics, JEE, and NEET.",
    url: "/tools/interference-diffraction-calculator",
    type: "website",
  },
};

export default function InterferenceDiffractionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
