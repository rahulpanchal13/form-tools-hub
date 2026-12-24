import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ideal Gas Law (PV = nRT) Calculator",
  description:
    "Solve Ideal Gas Law (PV = nRT) for Pressure, Volume, Moles, or Temperature in Kelvin/Celsius — quick Physics & Chemistry numerical helper for Class 11–12, JEE, NEET.",
  keywords: [
    "ideal gas law calculator pv nrt",
    "chemistry gas law solver",
    "pressure volume temperature moles calculator",
    "jee neet thermodynamics gas calculator",
  ],
  alternates: { canonical: "/tools/ideal-gas-calculator" },
  openGraph: {
    title: "Ideal Gas Law (PV = nRT) Calculator",
    description: "Solve Ideal Gas Law (PV = nRT) for Pressure, Volume, Moles, or Temperature in Kelvin/Celsius — quick Physics & Chemistry numerical helper for Class 11–12, JEE, NEET.",
    url: "/tools/ideal-gas-calculator",
    type: "website",
  },
};

export default function IdealGasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
