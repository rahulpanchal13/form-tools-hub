import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Snell's Law & Critical Angle (TIR) Calculator | FormSeva Hub",
  description:
    "Solve Snell's Law (n1 sin θ1 = n2 sin θ2), Angle of Refraction, Critical Angle, and Total Internal Reflection (TIR) for Class 12, JEE, and NEET Optics.",
  keywords: [
    "snells law calculator physics",
    "critical angle total internal reflection calculator",
    "refractive index angle of refraction",
    "jee neet ray optics snells law",
  ],
  alternates: { canonical: "/tools/snells-law-calculator" },
};

export default function SnellsLawLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
