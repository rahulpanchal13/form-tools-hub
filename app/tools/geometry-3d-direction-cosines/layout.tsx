import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D Distance, Section & Direction Cosines Calculator",
  description:
    "Compute 3D Euclidean Distance, Midpoint, m:n Section Point, and Direction Cosines (l, m, n) between two 3D points P1 and P2.",
  keywords: [
    "3d distance section formula calculator",
    "direction cosines l m n calculator",
    "class 12 jee 3d geometry",
  ],
  alternates: { canonical: "/tools/geometry-3d-direction-cosines" },
  openGraph: {
    title: "3D Distance, Section & Direction Cosines Calculator",
    description: "Compute 3D Euclidean Distance, Midpoint, m:n Section Point, and Direction Cosines (l, m, n) between two 3D points P1 and P2.",
    url: "/tools/geometry-3d-direction-cosines",
    type: "website",
  },
};

export default function Geometry3dLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
