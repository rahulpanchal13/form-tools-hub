import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Magnetic Force & Cyclotron Radius Calculator | FormSeva Hub",
  description:
    "Solve Class 12, JEE, and NEET Magnetism numericals: Lorentz Force (F = qvB sinθ), Cyclotron Radius (r = mv/qB), and Wire Force (F = BIL sinθ).",
  keywords: [
    "magnetic force qvb sin theta calculator",
    "cyclotron radius mv qb calculator",
    "lorentz magnetic force physics",
    "jee neet magnetism calculator",
  ],
  alternates: { canonical: "/tools/magnetic-force-calculator" },
};

export default function MagneticForceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
