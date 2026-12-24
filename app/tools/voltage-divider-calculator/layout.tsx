import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voltage Divider & Current Divider Calculator",
  description:
    "Calculate Output Voltage Vout = Vin · R2/(R1+R2) and Parallel Branch Currents I1, I2 for Electronics, Electrical Engineering, and Class 12 Physics.",
  keywords: [
    "voltage divider calculator vout",
    "current divider calculator parallel resistors",
    "electronics engineering circuit calculator",
    "ohms law divider calculator",
  ],
  alternates: { canonical: "/tools/voltage-divider-calculator" },
  openGraph: {
    title: "Voltage Divider & Current Divider Calculator",
    description: "Calculate Output Voltage Vout = Vin · R2/(R1+R2) and Parallel Branch Currents I1, I2 for Electronics, Electrical Engineering, and Class 12 Physics.",
    url: "/tools/voltage-divider-calculator",
    type: "website",
  },
};

export default function VoltageDividerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
