import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quadratic & Linear Equation Solver (Step-by-Step)",
  description:
    "Solve quadratic equations (ax² + bx + c = 0) and 2-variable linear equations (x, y) with discriminant and step-by-step roots for 10th, 12th, and Engineering Maths.",
  keywords: [
    "quadratic equation solver step by step",
    "2 variable linear equation solver",
    "find roots of ax2 bx c",
    "maths equation calculator for students",
  ],
  alternates: { canonical: "/tools/equation-solver" },
  openGraph: {
    title: "Quadratic & Linear Equation Solver (Step-by-Step)",
    description: "Solve quadratic equations (ax² + bx + c = 0) and 2-variable linear equations (x, y) with discriminant and step-by-step roots for 10th, 12th, and Engineering Maths.",
    url: "/tools/equation-solver",
    type: "website",
  },
};

export default function EquationSolverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
