import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Van 't Hoff Factor & Osmotic Pressure (π = iMRT)",
  description:
    "Calculate Van 't Hoff Factor i = 1 + α(n - 1) for electrolytes and Osmotic Pressure π = iMRT (in atm & kPa) for JEE & NEET Chemistry.",
  keywords: [
    "vant hoff factor calculator",
    "osmotic pressure pi imrt calculator",
    "electrolyte dissociation chemistry",
  ],
  alternates: { canonical: "/tools/vant-hoff-osmotic-calculator" },
  openGraph: {
    title: "Van 't Hoff Factor & Osmotic Pressure (π = iMRT)",
    description: "Calculate Van 't Hoff Factor i = 1 + α(n - 1) for electrolytes and Osmotic Pressure π = iMRT (in atm & kPa) for JEE & NEET Chemistry.",
    url: "/tools/vant-hoff-osmotic-calculator",
    type: "website",
  },
};

export default function VantHoffOsmoticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
