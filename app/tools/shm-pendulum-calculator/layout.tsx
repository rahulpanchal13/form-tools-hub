import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SHM, Pendulum & Spring-Mass Calculator",
  description:
    "Calculate Simple Pendulum Period (T = 2π√(L/g)), Spring-Mass Oscillation Period (T = 2π√(m/k)), Max Velocity (Aω), and Max Acceleration (Aω²) for Physics.",
  keywords: [
    "simple pendulum time period calculator",
    "spring mass shm calculator physics",
    "simple harmonic motion v max a max",
    "jee neet oscillation calculator",
  ],
  alternates: { canonical: "/tools/shm-pendulum-calculator" },
  openGraph: {
    title: "SHM, Pendulum & Spring-Mass Calculator",
    description: "Calculate Simple Pendulum Period (T = 2π√(L/g)), Spring-Mass Oscillation Period (T = 2π√(m/k)), Max Velocity (Aω), and Max Acceleration (Aω²) for Physics.",
    url: "/tools/shm-pendulum-calculator",
    type: "website",
  },
};

export default function ShmPendulumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
