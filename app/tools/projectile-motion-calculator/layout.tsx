import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projectile Motion Calculator (Range, Height & Time)",
  description:
    "Calculate Horizontal Range (R), Maximum Height (H), and Time of Flight (T) for Projectile Motion from initial velocity u, launch angle θ, and gravity g.",
  keywords: [
    "projectile motion calculator",
    "range maximum height time of flight",
    "jee neet kinematics calculator",
  ],
  alternates: { canonical: "/tools/projectile-motion-calculator" },
  openGraph: {
    title: "Projectile Motion Calculator (Range, Height & Time)",
    description: "Calculate Horizontal Range (R), Maximum Height (H), and Time of Flight (T) for Projectile Motion from initial velocity u, launch angle θ, and gravity g.",
    url: "/tools/projectile-motion-calculator",
    type: "website",
  },
};

export default function ProjectileMotionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
