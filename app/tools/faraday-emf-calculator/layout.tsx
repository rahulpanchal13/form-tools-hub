import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faraday Electromagnetic Induction (EMF) Calculator",
  description:
    "Calculate Induced EMF |e| = N·|ΔΦ/Δt|, Induced Current I = e/R, and Charge Flown ΔQ = N·ΔΦ/R for JEE & NEET Physics.",
  keywords: [
    "faradays law emf calculator",
    "electromagnetic induction flux calculator",
    "induced current charge flown physics",
  ],
  alternates: { canonical: "/tools/faraday-emf-calculator" },
  openGraph: {
    title: "Faraday Electromagnetic Induction (EMF) Calculator",
    description: "Calculate Induced EMF |e| = N·|ΔΦ/Δt|, Induced Current I = e/R, and Charge Flown ΔQ = N·ΔΦ/R for JEE & NEET Physics.",
    url: "/tools/faraday-emf-calculator",
    type: "website",
  },
};

export default function FaradayEmfLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
