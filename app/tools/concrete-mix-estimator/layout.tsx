import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Civil Concrete Mix (M15/M20/M25) Estimator",
  description:
    "Calculate Dry Volume (1.54×), Cement Bags (50 kg), Sand, and Coarse Aggregate volumes for M15, M20, and M25 concrete grades in Civil Engineering.",
  keywords: [
    "concrete mix calculator m20 cement bags",
    "civil engineering concrete quantity",
    "dry volume 1.54 cement sand aggregate",
  ],
  alternates: { canonical: "/tools/concrete-mix-estimator" },
  openGraph: {
    title: "Civil Concrete Mix (M15/M20/M25) Estimator",
    description: "Calculate Dry Volume (1.54×), Cement Bags (50 kg), Sand, and Coarse Aggregate volumes for M15, M20, and M25 concrete grades in Civil Engineering.",
    url: "/tools/concrete-mix-estimator",
    type: "website",
  },
};

export default function ConcreteMixLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
