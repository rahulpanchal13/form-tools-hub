import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2×2 & 3×3 Matrix Calculator (Determinant, Transpose, Inverse)",
  description:
    "Calculate Determinant, Transpose, and Inverse of 2×2 and 3×3 matrices instantly for 12th Maths and Engineering Mathematics.",
  keywords: [
    "3x3 matrix determinant calculator",
    "matrix inverse calculator step by step",
    "2x2 matrix transpose and inverse",
    "engineering maths matrix solver",
  ],
  alternates: { canonical: "/tools/matrix-calculator" },
  openGraph: {
    title: "2×2 & 3×3 Matrix Calculator (Determinant, Transpose, Inverse)",
    description: "Calculate Determinant, Transpose, and Inverse of 2×2 and 3×3 matrices instantly for 12th Maths and Engineering Mathematics.",
    url: "/tools/matrix-calculator",
    type: "website",
  },
};

export default function MatrixCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
