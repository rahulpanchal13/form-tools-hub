import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Complex Number Calculator (a + bi & Polar Form)",
  description:
    "Add, subtract, multiply, divide complex numbers (a + bi) and compute Magnitude |z|, Angle θ, and Polar Form for Class 11–12 and Engineering Maths.",
  keywords: [
    "complex number calculator a+bi",
    "polar form complex number calculator",
    "multiply divide complex numbers online",
    "engineering maths complex solver",
  ],
  alternates: { canonical: "/tools/complex-calculator" },
  openGraph: {
    title: "Complex Number Calculator (a + bi & Polar Form)",
    description: "Add, subtract, multiply, divide complex numbers (a + bi) and compute Magnitude |z|, Angle θ, and Polar Form for Class 11–12 and Engineering Maths.",
    url: "/tools/complex-calculator",
    type: "website",
  },
};

export default function ComplexCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
