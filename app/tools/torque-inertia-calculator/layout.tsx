import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Torque, Angular Momentum & Moment of Inertia Calculator",
  description:
    "Calculate Moment of Inertia (Solid Sphere, Hollow Sphere, Disc, Cylinder, Rod), Torque (τ = rF sinθ), Angular Momentum (L = Iω), and Rotational KE.",
  keywords: [
    "moment of inertia calculator physics",
    "torque rf sin theta calculator",
    "rotational kinetic energy angular momentum",
    "jee neet rotational motion calculator",
  ],
  alternates: { canonical: "/tools/torque-inertia-calculator" },
  openGraph: {
    title: "Torque, Angular Momentum & Moment of Inertia Calculator",
    description: "Calculate Moment of Inertia (Solid Sphere, Hollow Sphere, Disc, Cylinder, Rod), Torque (τ = rF sinθ), Angular Momentum (L = Iω), and Rotational KE.",
    url: "/tools/torque-inertia-calculator",
    type: "website",
  },
};

export default function TorqueInertiaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
