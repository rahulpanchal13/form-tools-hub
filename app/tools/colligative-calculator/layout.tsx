import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Colligative Properties (ΔTb, ΔTf & Osmotic Pressure)",
  description:
    "Calculate Boiling Point Elevation (ΔTb = iKbm), Freezing Point Depression (ΔTf = iKfm), and Osmotic Pressure (π = iMRT) for Class 12 Chemistry, JEE, and NEET.",
  keywords: [
    "colligative properties calculator chemistry",
    "boiling point elevation delta tb calculator",
    "freezing point depression delta tf",
    "osmotic pressure imrt calculator",
  ],
  alternates: { canonical: "/tools/colligative-calculator" },
  openGraph: {
    title: "Colligative Properties (ΔTb, ΔTf & Osmotic Pressure)",
    description: "Calculate Boiling Point Elevation (ΔTb = iKbm), Freezing Point Depression (ΔTf = iKfm), and Osmotic Pressure (π = iMRT) for Class 12 Chemistry, JEE, and NEET.",
    url: "/tools/colligative-calculator",
    type: "website",
  },
};

export default function ColligativeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
