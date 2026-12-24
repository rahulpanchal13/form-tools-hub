import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D Vector Calculator (Dot Product, Cross Product & Angle)",
  description:
    "Compute Dot Product (A·B), Cross Product (A×B), Magnitudes (|A|, |B|), and Angle θ between two 3D vectors for Physics, JEE, and Engineering Mechanics.",
  keywords: [
    "3d vector dot and cross product calculator",
    "angle between two vectors calculator",
    "physics vector calculator online",
    "engineering mechanics vector solver",
  ],
  alternates: { canonical: "/tools/vector-calculator" },
  openGraph: {
    title: "3D Vector Calculator (Dot Product, Cross Product & Angle)",
    description: "Compute Dot Product (A·B), Cross Product (A×B), Magnitudes (|A|, |B|), and Angle θ between two 3D vectors for Physics, JEE, and Engineering Mechanics.",
    url: "/tools/vector-calculator",
    type: "website",
  },
};

export default function VectorCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
