import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gear Ratio, Output RPM & Torque Calculator",
  description:
    "Calculate Gear Ratio (Z2 / Z1), Output Speed (RPM), and Output Torque (N·m) from Driver/Driven gear teeth and efficiency for Mechanical & Robotics.",
  keywords: [
    "gear ratio rpm torque calculator",
    "mechanical engineering gear train",
    "robotics motor gear ratio",
  ],
  alternates: { canonical: "/tools/gear-ratio-torque-calculator" },
  openGraph: {
    title: "Gear Ratio, Output RPM & Torque Calculator",
    description: "Calculate Gear Ratio (Z2 / Z1), Output Speed (RPM), and Output Torque (N·m) from Driver/Driven gear teeth and efficiency for Mechanical & Robotics.",
    url: "/tools/gear-ratio-torque-calculator",
    type: "website",
  },
};

export default function GearRatioTorqueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
