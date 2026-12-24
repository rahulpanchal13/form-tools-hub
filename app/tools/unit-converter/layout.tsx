import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Science & Engineering Unit Converter (Length, Mass, Temp, Data)",
  description:
    "Convert Length, Mass, Temperature, Area, Speed, and Data Storage (KB, MB, GB) units instantly for Science, Physics, and Engineering students.",
  keywords: [
    "science unit converter online",
    "engineering unit conversion calculator",
    "kb mb gb converter",
    "celsius to fahrenheit kelvin converter",
  ],
  alternates: { canonical: "/tools/unit-converter" },
  openGraph: {
    title: "Science & Engineering Unit Converter (Length, Mass, Temp, Data)",
    description: "Convert Length, Mass, Temperature, Area, Speed, and Data Storage (KB, MB, GB) units instantly for Science, Physics, and Engineering students.",
    url: "/tools/unit-converter",
    type: "website",
  },
};

export default function UnitConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
