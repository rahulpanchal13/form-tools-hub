import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hydrogen Spectrum (Rydberg Wavelength) Calculator | FormSeva Hub",
  description:
    "Calculate emission/absorption Wavelength (nm), Wavenumber, and Photon Energy (eV) for Hydrogen-like atoms using the Rydberg formula.",
  keywords: [
    "rydberg formula wavelength calculator",
    "lyman balmer paschen hydrogen spectrum",
    "jee neet atomic structure",
  ],
  alternates: { canonical: "/tools/rydberg-spectrum-calculator" },
};

export default function RydbergSpectrumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
