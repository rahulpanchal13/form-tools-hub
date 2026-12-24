import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wheatstone & Meter Bridge Resistance Calculator",
  description:
    "Solve Balanced Wheatstone Bridge unknown resistance (R4 = R2·R3 / R1) and Meter Bridge (X = R(100-l)/l) for Class 12 Physics Lab, JEE, and NEET.",
  keywords: [
    "wheatstone bridge unknown resistance calculator",
    "meter bridge physics practical calculator",
    "balanced bridge r1 r2 r3 r4",
    "class 12 physics lab calculator",
  ],
  alternates: { canonical: "/tools/wheatstone-bridge-calculator" },
  openGraph: {
    title: "Wheatstone & Meter Bridge Resistance Calculator",
    description: "Solve Balanced Wheatstone Bridge unknown resistance (R4 = R2·R3 / R1) and Meter Bridge (X = R(100-l)/l) for Class 12 Physics Lab, JEE, and NEET.",
    url: "/tools/wheatstone-bridge-calculator",
    type: "website",
  },
};

export default function WheatstoneBridgeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
