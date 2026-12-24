import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Running Pace & 400m Lap Calculator (Police, Army, SSC GD PET)",
  description:
    "Calculate required 400m track lap time and km/h speed for Gujarat Police (1600m/5000m), SSC GD, and Army Agniveer Physical Efficiency Test (PET).",
  keywords: [
    "1600m running 400m lap calculator",
    "gujarat police running pace calculator",
    "5km ssc gd running time per km",
    "army agniveer 1600m lap time",
  ],
  alternates: { canonical: "/tools/running-pace-calculator" },
  openGraph: {
    title: "Running Pace & 400m Lap Calculator (Police, Army, SSC GD PET)",
    description: "Calculate required 400m track lap time and km/h speed for Gujarat Police (1600m/5000m), SSC GD, and Army Agniveer Physical Efficiency Test (PET).",
    url: "/tools/running-pace-calculator",
    type: "website",
  },
};

export default function RunningPaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
