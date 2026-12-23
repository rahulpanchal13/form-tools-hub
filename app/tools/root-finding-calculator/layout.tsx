import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Numerical Root Finder (Bisection & Newton-Raphson) | FormSeva Hub",
  description:
    "Solve polynomial equations ax³ + bx² + cx + d = 0 step-by-step using Bisection Method or Newton-Raphson iterations for Engineering Maths.",
  keywords: [
    "bisection method calculator",
    "newton raphson method calculator",
    "numerical methods root finder",
  ],
  alternates: { canonical: "/tools/root-finding-calculator" },
};

export default function RootFindingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
