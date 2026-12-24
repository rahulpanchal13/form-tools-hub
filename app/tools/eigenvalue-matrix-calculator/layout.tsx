import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2×2 Matrix Eigenvalues & Characteristic Equation",
  description:
    "Compute Trace, Determinant, Characteristic Polynomial λ² - Tr(A)λ + Det(A) = 0, and Real/Complex Eigenvalues for any 2×2 matrix.",
  keywords: [
    "eigenvalues 2x2 matrix calculator",
    "characteristic equation linear algebra",
    "trace determinant eigenvalues",
  ],
  alternates: { canonical: "/tools/eigenvalue-matrix-calculator" },
  openGraph: {
    title: "2×2 Matrix Eigenvalues & Characteristic Equation",
    description: "Compute Trace, Determinant, Characteristic Polynomial λ² - Tr(A)λ + Det(A) = 0, and Real/Complex Eigenvalues for any 2×2 matrix.",
    url: "/tools/eigenvalue-matrix-calculator",
    type: "website",
  },
};

export default function EigenvalueMatrixLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
