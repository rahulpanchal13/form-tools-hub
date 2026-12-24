import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Circular Motion & Banking of Roads Calculator",
  description:
    "Calculate Centripetal Force (mv²/r), Centripetal Acceleration (v²/r), Max Safe Turning Speed (√μrg), and Ideal Banking Angle (tanθ = v²/rg).",
  keywords: [
    "centripetal force banking of roads calculator",
    "max safe speed flat road mu r g",
    "banking angle tan theta v2 rg",
    "jee neet circular motion calculator",
  ],
  alternates: { canonical: "/tools/circular-motion-calculator" },
  openGraph: {
    title: "Circular Motion & Banking of Roads Calculator",
    description: "Calculate Centripetal Force (mv²/r), Centripetal Acceleration (v²/r), Max Safe Turning Speed (√μrg), and Ideal Banking Angle (tanθ = v²/rg).",
    url: "/tools/circular-motion-calculator",
    type: "website",
  },
};

export default function CircularMotionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
