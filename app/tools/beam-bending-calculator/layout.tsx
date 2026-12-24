import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beam Bending Moment & Shear Force (SOM) Calc",
  description:
    "Calculate Support Reactions (Ra, Rb), Maximum Shear Force (Vmax), and Maximum Bending Moment (Mmax) for Simply Supported & Cantilever Beams.",
  keywords: [
    "bending moment shear force calculator",
    "simply supported beam cantilever som",
    "strength of materials civil mechanical",
  ],
  alternates: { canonical: "/tools/beam-bending-calculator" },
  openGraph: {
    title: "Beam Bending Moment & Shear Force (SOM) Calc",
    description: "Calculate Support Reactions (Ra, Rb), Maximum Shear Force (Vmax), and Maximum Bending Moment (Mmax) for Simply Supported & Cantilever Beams.",
    url: "/tools/beam-bending-calculator",
    type: "website",
  },
};

export default function BeamBendingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
