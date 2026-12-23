import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solenoid, Wire & Loop Magnetic Field Calculator | FormSeva Hub",
  description:
    "Calculate Magnetic Field B for an Ideal Solenoid (μ0nI), Long Straight Wire (μ0I/2πr), and Circular Loop Center (μ0I/2R) for Physics.",
  keywords: [
    "solenoid magnetic field calculator mu0 n i",
    "straight wire circular loop magnetic field",
    "biot savart ampere law calculator",
  ],
  alternates: { canonical: "/tools/solenoid-field-calculator" },
};

export default function SolenoidFieldLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
