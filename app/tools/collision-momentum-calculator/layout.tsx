import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Momentum & 1D Collision Calculator",
  description:
    "Calculate final velocities v1, v2 and Kinetic Energy lost for 1D Elastic and Inelastic Collisions using Coefficient of Restitution e.",
  keywords: [
    "1d elastic inelastic collision calculator",
    "conservation of momentum calculator",
    "coefficient of restitution collision",
  ],
  alternates: { canonical: "/tools/collision-momentum-calculator" },
  openGraph: {
    title: "Momentum & 1D Collision Calculator",
    description: "Calculate final velocities v1, v2 and Kinetic Energy lost for 1D Elastic and Inelastic Collisions using Coefficient of Restitution e.",
    url: "/tools/collision-momentum-calculator",
    type: "website",
  },
};

export default function CollisionMomentumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
