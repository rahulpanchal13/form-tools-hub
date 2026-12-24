import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3×3 Matrix Determinant & Trace Calculator",
  description:
    "Compute the Determinant, Trace, and Invertibility (Singular vs Non-Singular) of any 3×3 numeric matrix for Linear Algebra & JEE.",
  keywords: [
    "3x3 matrix determinant calculator",
    "matrix trace singular invertible checker",
    "linear algebra jee maths",
  ],
  alternates: { canonical: "/tools/matrix-3x3-determinant" },
  openGraph: {
    title: "3×3 Matrix Determinant & Trace Calculator",
    description: "Compute the Determinant, Trace, and Invertibility (Singular vs Non-Singular) of any 3×3 numeric matrix for Linear Algebra & JEE.",
    url: "/tools/matrix-3x3-determinant",
    type: "website",
  },
};

export default function Matrix3x3DeterminantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
