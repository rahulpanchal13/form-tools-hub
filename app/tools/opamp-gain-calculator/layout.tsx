import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Op-Amp Gain (Inverting & Non-Inverting) Calculator",
  description:
    "Calculate Op-Amp Voltage Gain Av and Output Voltage Vout for Inverting (-Rf/Rin) and Non-Inverting (1 + Rf/R1) amplifier circuits.",
  keywords: [
    "op amp gain calculator inverting non inverting",
    "operational amplifier vout calculator",
    "analog electronics lab calculator",
  ],
  alternates: { canonical: "/tools/opamp-gain-calculator" },
  openGraph: {
    title: "Op-Amp Gain (Inverting & Non-Inverting) Calculator",
    description: "Calculate Op-Amp Voltage Gain Av and Output Voltage Vout for Inverting (-Rf/Rin) and Non-Inverting (1 + Rf/R1) amplifier circuits.",
    url: "/tools/opamp-gain-calculator",
    type: "website",
  },
};

export default function OpampGainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
