import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nominal vs Effective Annual Rate (EAR) Calculator | FormSeva Hub",
  description:
    "Compare Nominal Interest Rate vs Effective Annual Rate (EAR) across Annual, Semi-Annual, Quarterly, Monthly, Daily, and Continuous compounding.",
  keywords: [
    "effective annual rate ear calculator",
    "nominal vs effective interest rate",
    "continuous compounding finance calculator",
  ],
  alternates: { canonical: "/tools/ear-compound-calculator" },
};

export default function EarCompoundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
