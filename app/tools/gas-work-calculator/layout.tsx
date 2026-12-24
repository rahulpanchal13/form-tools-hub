import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thermodynamic Gas Work (Isobaric & Isothermal) Calculator",
  description:
    "Calculate Thermodynamic Work Done by a gas in Isobaric (W = PΔV) and Isothermal (W = nRT ln(V2/V1)) processes for Physics & Chemistry.",
  keywords: [
    "isothermal work done calculator nrt ln v2 v1",
    "isobaric work p delta v calculator",
    "thermodynamics gas work physics",
  ],
  alternates: { canonical: "/tools/gas-work-calculator" },
  openGraph: {
    title: "Thermodynamic Gas Work (Isobaric & Isothermal) Calculator",
    description: "Calculate Thermodynamic Work Done by a gas in Isobaric (W = PΔV) and Isothermal (W = nRT ln(V2/V1)) processes for Physics & Chemistry.",
    url: "/tools/gas-work-calculator",
    type: "website",
  },
};

export default function GasWorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
