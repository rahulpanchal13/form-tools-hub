import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thermodynamics & Carnot Efficiency Calculator",
  description:
    "Calculate Specific Heat (Q = mcΔT), Calories conversion, and Carnot Engine Maximum Efficiency (η = 1 - Tc/Th) for Class 11–12, JEE, and NEET Physics.",
  keywords: [
    "carnot efficiency calculator physics",
    "specific heat q mc delta t calculator",
    "thermodynamics calculator jee neet",
    "joules to calories converter",
  ],
  alternates: { canonical: "/tools/thermodynamics-calculator" },
  openGraph: {
    title: "Thermodynamics & Carnot Efficiency Calculator",
    description: "Calculate Specific Heat (Q = mcΔT), Calories conversion, and Carnot Engine Maximum Efficiency (η = 1 - Tc/Th) for Class 11–12, JEE, and NEET Physics.",
    url: "/tools/thermodynamics-calculator",
    type: "website",
  },
};

export default function ThermodynamicsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
