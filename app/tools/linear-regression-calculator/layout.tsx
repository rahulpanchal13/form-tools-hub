import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Linear Regression (y = mx + c) & Correlation (r)",
  description:
    "Compute Least-Squares Best-Fit Line y = mx + c, Pearson Correlation Coefficient (r), and R² from (x, y) data pairs for Lab & Statistics.",
  keywords: [
    "linear regression calculator",
    "pearson correlation r calculator",
    "least squares line of best fit",
  ],
  alternates: { canonical: "/tools/linear-regression-calculator" },
  openGraph: {
    title: "Linear Regression (y = mx + c) & Correlation (r)",
    description: "Compute Least-Squares Best-Fit Line y = mx + c, Pearson Correlation Coefficient (r), and R² from (x, y) data pairs for Lab & Statistics.",
    url: "/tools/linear-regression-calculator",
    type: "website",
  },
};

export default function LinearRegressionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
