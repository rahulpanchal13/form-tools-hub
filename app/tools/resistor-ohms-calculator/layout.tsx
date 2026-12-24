import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ohm's Law & 4-Band Resistor Color Code Calculator",
  description:
    "Decode 4-band resistor color codes (Ω, kΩ, MΩ) and solve Ohm's Law (Voltage V, Current I, Resistance R, Power P) for Physics & Engineering labs.",
  keywords: [
    "resistor color code calculator 4 band",
    "ohms law calculator v i r p",
    "physics lab resistor calculator",
    "electrical engineering calculator",
  ],
  alternates: { canonical: "/tools/resistor-ohms-calculator" },
  openGraph: {
    title: "Ohm's Law & 4-Band Resistor Color Code Calculator",
    description: "Decode 4-band resistor color codes (Ω, kΩ, MΩ) and solve Ohm's Law (Voltage V, Current I, Resistance R, Power P) for Physics & Engineering labs.",
    url: "/tools/resistor-ohms-calculator",
    type: "website",
  },
};

export default function ResistorOhmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
