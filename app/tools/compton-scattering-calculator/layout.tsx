import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compton Scattering Wavelength Shift (Δλ) Calc | FormSeva Hub",
  description:
    "Calculate Compton Wavelength Shift Δλ = (h / m_e c)(1 - cosθ), Scattered Photon Wavelength λ', and Recoil Electron Kinetic Energy for Modern Physics.",
  keywords: [
    "compton scattering calculator",
    "compton wavelength shift delta lambda",
    "modern physics quantum mechanics",
  ],
  alternates: { canonical: "/tools/compton-scattering-calculator" },
};

export default function ComptonScatteringLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
