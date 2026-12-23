import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Numerical Integration (Trapezoidal & Simpson's 1/3) | FormSeva Hub",
  description:
    "Approximate definite integrals from tabulated y-values or step size h using Trapezoidal Rule and Simpson's 1/3 Rule for Engineering Maths.",
  keywords: [
    "trapezoidal rule calculator",
    "simpson 1/3 rule calculator",
    "numerical integration engineering maths",
  ],
  alternates: { canonical: "/tools/numerical-integration-calculator" },
};

export default function NumericalIntegrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
