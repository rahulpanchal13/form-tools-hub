import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gravitation, Escape & Orbital Velocity Calculator",
  description:
    "Calculate Universal Gravitational Force (F = GMm/r²), Orbital Velocity, Escape Velocity, and Gravity g at Altitude h for Class 11–12, JEE, and NEET.",
  keywords: [
    "escape velocity orbital velocity calculator",
    "universal gravitation force gmm r2",
    "gravity at altitude h calculator",
    "jee neet gravitation calculator",
  ],
  alternates: { canonical: "/tools/gravitation-orbit-calculator" },
  openGraph: {
    title: "Gravitation, Escape & Orbital Velocity Calculator",
    description: "Calculate Universal Gravitational Force (F = GMm/r²), Orbital Velocity, Escape Velocity, and Gravity g at Altitude h for Class 11–12, JEE, and NEET.",
    url: "/tools/gravitation-orbit-calculator",
    type: "website",
  },
};

export default function GravitationOrbitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
