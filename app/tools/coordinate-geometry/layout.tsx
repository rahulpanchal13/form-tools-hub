import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coordinate Geometry Calculator (Distance, Midpoint, Slope)",
  description:
    "Calculate Distance, Midpoint, Slope (m), and Straight Line Equation (y = mx + c) between two points (x1, y1) and (x2, y2) instantly.",
  keywords: [
    "distance between two points calculator",
    "midpoint and slope calculator",
    "equation of line from two points",
    "coordinate geometry solver online",
  ],
  alternates: { canonical: "/tools/coordinate-geometry" },
  openGraph: {
    title: "Coordinate Geometry Calculator (Distance, Midpoint, Slope)",
    description: "Calculate Distance, Midpoint, Slope (m), and Straight Line Equation (y = mx + c) between two points (x1, y1) and (x2, y2) instantly.",
    url: "/tools/coordinate-geometry",
    type: "website",
  },
};

export default function CoordinateGeometryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
