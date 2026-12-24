import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photoelectric Effect & de Broglie Wavelength Calculator",
  description:
    "Solve Einstein Photoelectric Equation (Kmax = hc/λ - φ), Stopping Potential V0, Threshold Wavelength, and de Broglie Wavelength (λ = h/mv) for Physics.",
  keywords: [
    "photoelectric effect stopping potential calculator",
    "de broglie wavelength calculator h mv",
    "threshold wavelength work function calculator",
    "jee neet modern physics calculator",
  ],
  alternates: { canonical: "/tools/photoelectric-calculator" },
  openGraph: {
    title: "Photoelectric Effect & de Broglie Wavelength Calculator",
    description: "Solve Einstein Photoelectric Equation (Kmax = hc/λ - φ), Stopping Potential V0, Threshold Wavelength, and de Broglie Wavelength (λ = h/mv) for Physics.",
    url: "/tools/photoelectric-calculator",
    type: "website",
  },
};

export default function PhotoelectricLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
