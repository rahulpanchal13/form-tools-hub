import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2D & 3D Geometry Area, Perimeter & Volume Calculator | FormSeva Hub",
  description:
    "Calculate Area, Perimeter, Surface Area, and Volume for Circle, Rectangle, Triangle, Cylinder, Cone, and Sphere instantly.",
  keywords: [
    "area and volume calculator",
    "cylinder cone sphere volume calculator",
    "circle triangle rectangle area perimeter",
    "geometry mensuration calculator",
  ],
  alternates: { canonical: "/tools/geometry-calculator" },
};

export default function GeometryCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
