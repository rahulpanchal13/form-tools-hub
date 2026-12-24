import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bohr Atom & Hydrogen Spectrum Calculator",
  description:
    "Calculate Bohr Orbit Energy (En = -13.6 Z²/n² eV), Orbit Radius (rn), Velocity, and Rydberg Spectral Transition Wavelength for JEE, NEET, and Class 12.",
  keywords: [
    "bohr model energy radius calculator",
    "hydrogen spectrum rydberg wavelength calculator",
    "bohr orbit energy -13.6 z2 n2",
    "jee neet atomic structure calculator",
  ],
  alternates: { canonical: "/tools/bohr-atom-calculator" },
  openGraph: {
    title: "Bohr Atom & Hydrogen Spectrum Calculator",
    description: "Calculate Bohr Orbit Energy (En = -13.6 Z²/n² eV), Orbit Radius (rn), Velocity, and Rydberg Spectral Transition Wavelength for JEE, NEET, and Class 12.",
    url: "/tools/bohr-atom-calculator",
    type: "website",
  },
};

export default function BohrAtomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
