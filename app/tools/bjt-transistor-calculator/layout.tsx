import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BJT Transistor Gain (β, α, Ic, Ib, Ie) Calculator",
  description:
    "Calculate BJT Common-Emitter Gain β, Common-Base Gain α = β/(β+1), Collector Current Ic, and Emitter Current Ie for Analog Electronics.",
  keywords: [
    "bjt transistor beta alpha calculator",
    "ic ib ie transistor current calculator",
    "analog electronics bjt",
  ],
  alternates: { canonical: "/tools/bjt-transistor-calculator" },
  openGraph: {
    title: "BJT Transistor Gain (β, α, Ic, Ib, Ie) Calculator",
    description: "Calculate BJT Common-Emitter Gain β, Common-Base Gain α = β/(β+1), Collector Current Ic, and Emitter Current Ie for Analog Electronics.",
    url: "/tools/bjt-transistor-calculator",
    type: "website",
  },
};

export default function BjtTransistorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
