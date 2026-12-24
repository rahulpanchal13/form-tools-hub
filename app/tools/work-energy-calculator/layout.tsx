import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work, Power & Kinetic/Potential Energy Calculator",
  description:
    "Calculate Mechanical Work Done (W = Fd cosθ), Kinetic Energy (½mv²), Gravitational Potential Energy (mgh), and Power (P = W/t) for Class 11–12, JEE, and NEET.",
  keywords: [
    "work power energy calculator physics",
    "kinetic energy potential energy calculator",
    "work done fd cos theta calculator",
    "jee neet mechanics calculator",
  ],
  alternates: { canonical: "/tools/work-energy-calculator" },
  openGraph: {
    title: "Work, Power & Kinetic/Potential Energy Calculator",
    description: "Calculate Mechanical Work Done (W = Fd cosθ), Kinetic Energy (½mv²), Gravitational Potential Energy (mgh), and Power (P = W/t) for Class 11–12, JEE, and NEET.",
    url: "/tools/work-energy-calculator",
    type: "website",
  },
};

export default function WorkEnergyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
