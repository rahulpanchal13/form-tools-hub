import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lens Maker's Formula & Lens Power Calculator",
  description:
    "Calculate Focal Length (f) and Dioptre Power (P) using Lens Maker's Formula 1/f = (n - 1)(1/R1 - 1/R2), plus combined power of two thin lenses.",
  keywords: [
    "lens makers formula calculator",
    "power of lens dioptre calculator",
    "ray optics jee neet physics",
  ],
  alternates: { canonical: "/tools/lens-maker-calculator" },
  openGraph: {
    title: "Lens Maker's Formula & Lens Power Calculator",
    description: "Calculate Focal Length (f) and Dioptre Power (P) using Lens Maker's Formula 1/f = (n - 1)(1/R1 - 1/R2), plus combined power of two thin lenses.",
    url: "/tools/lens-maker-calculator",
    type: "website",
  },
};

export default function LensMakerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
