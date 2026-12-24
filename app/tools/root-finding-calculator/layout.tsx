import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Numerical Root Finder (Bisection & Newton-Raphson)",
  description:
    "Solve polynomial equations ax³ + bx² + cx + d = 0 step-by-step using Bisection Method or Newton-Raphson iterations for Engineering Maths.",
  keywords: [
    "bisection method calculator",
    "newton raphson method calculator",
    "numerical methods root finder",
  ],
  alternates: { canonical: "/tools/root-finding-calculator" },
  openGraph: {
    title: "Numerical Root Finder (Bisection & Newton-Raphson)",
    description: "Solve polynomial equations ax³ + bx² + cx + d = 0 step-by-step using Bisection Method or Newton-Raphson iterations for Engineering Maths.",
    url: "/tools/root-finding-calculator",
    type: "website",
  },
};

export default function RootFindingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
