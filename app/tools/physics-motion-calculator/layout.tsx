import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kinematics & Projectile Motion Calculator",
  description:
    "Solve Physics SUVAT motion equations (v = u + at, s = ut + ½at²) and Projectile Motion (Range, Max Height, Time of Flight) with formulas for Class 11–12, JEE, and NEET.",
  keywords: [
    "projectile motion calculator physics",
    "suvat kinematics equations solver",
    "range max height time of flight calculator",
    "jee neet physics motion calculator",
  ],
  alternates: { canonical: "/tools/physics-motion-calculator" },
  openGraph: {
    title: "Kinematics & Projectile Motion Calculator",
    description: "Solve Physics SUVAT motion equations (v = u + at, s = ut + ½at²) and Projectile Motion (Range, Max Height, Time of Flight) with formulas for Class 11–12, JEE, and NEET.",
    url: "/tools/physics-motion-calculator",
    type: "website",
  },
};

export default function PhysicsMotionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
