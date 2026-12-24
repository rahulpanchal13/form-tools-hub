import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trigonometry Values & Standard Angles Table (0°–360°)",
  description:
    "Calculate sin, cos, tan, cosec, sec, and cot for any angle in Degrees or Radians, plus a quick reference table for 0°, 30°, 45°, 60°, 90°, 180°, and 360°.",
  keywords: [
    "trigonometry table 0 to 360 degrees",
    "sin cos tan cosec sec cot calculator",
    "degree to radian trigonometry calculator",
    "class 10 11 12 trigonometry values",
  ],
  alternates: { canonical: "/tools/trig-calculator" },
  openGraph: {
    title: "Trigonometry Values & Standard Angles Table (0°–360°)",
    description: "Calculate sin, cos, tan, cosec, sec, and cot for any angle in Degrees or Radians, plus a quick reference table for 0°, 30°, 45°, 60°, 90°, 180°, and 360°.",
    url: "/tools/trig-calculator",
    type: "website",
  },
};

export default function TrigCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
