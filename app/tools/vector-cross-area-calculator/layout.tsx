import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vector Cross Product & Triangle Area Calculator",
  description:
    "Compute 3D Vector Cross Product (a × b), Magnitude |a × b|, Parallelogram & Triangle Area, and Unit Normal Vector for JEE & Engineering.",
  keywords: [
    "vector cross product calculator",
    "area of triangle using vectors",
    "3d vector unit normal calculator",
  ],
  alternates: { canonical: "/tools/vector-cross-area-calculator" },
  openGraph: {
    title: "Vector Cross Product & Triangle Area Calculator",
    description: "Compute 3D Vector Cross Product (a × b), Magnitude |a × b|, Parallelogram & Triangle Area, and Unit Normal Vector for JEE & Engineering.",
    url: "/tools/vector-cross-area-calculator",
    type: "website",
  },
};

export default function VectorCrossAreaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
