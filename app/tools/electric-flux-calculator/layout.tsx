import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gauss's Law & Electric Flux Calculator",
  description:
    "Calculate Total Electric Flux (Φ = q/ε0) and Radial Electric Field E = kq/r² for Class 12 Electrostatics, JEE, and NEET.",
  keywords: [
    "gauss law electric flux calculator",
    "electric field kq r2 calculator",
    "electrostatics flux q epsilon 0",
  ],
  alternates: { canonical: "/tools/electric-flux-calculator" },
  openGraph: {
    title: "Gauss's Law & Electric Flux Calculator",
    description: "Calculate Total Electric Flux (Φ = q/ε0) and Radial Electric Field E = kq/r² for Class 12 Electrostatics, JEE, and NEET.",
    url: "/tools/electric-flux-calculator",
    type: "website",
  },
};

export default function ElectricFluxLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
