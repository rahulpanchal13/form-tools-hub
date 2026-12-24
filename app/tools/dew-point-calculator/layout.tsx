import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dew Point & Vapor Pressure (HVAC) Calculator",
  description:
    "Calculate Dew Point Temperature (°C) and Saturation / Actual Vapor Pressure (hPa) from Dry-Bulb Temperature and Relative Humidity (%) using the Magnus formula.",
  keywords: [
    "dew point calculator relative humidity",
    "magnus formula vapor pressure",
    "hvac psychrometrics mechanical",
  ],
  alternates: { canonical: "/tools/dew-point-calculator" },
  openGraph: {
    title: "Dew Point & Vapor Pressure (HVAC) Calculator",
    description: "Calculate Dew Point Temperature (°C) and Saturation / Actual Vapor Pressure (hPa) from Dry-Bulb Temperature and Relative Humidity (%) using the Magnus formula.",
    url: "/tools/dew-point-calculator",
    type: "website",
  },
};

export default function DewPointLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
