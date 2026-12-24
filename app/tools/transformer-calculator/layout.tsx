import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transformer Turns Ratio & Efficiency Calculator",
  description:
    "Calculate Transformer Secondary Voltage V2, Current I2, Turns Ratio, and Efficiency % for Class 12 Physics and Electrical Engineering.",
  keywords: [
    "transformer turns ratio calculator",
    "transformer efficiency calculation physics",
    "step up step down transformer calculator",
    "electrical engineering transformer",
  ],
  alternates: { canonical: "/tools/transformer-calculator" },
  openGraph: {
    title: "Transformer Turns Ratio & Efficiency Calculator",
    description: "Calculate Transformer Secondary Voltage V2, Current I2, Turns Ratio, and Efficiency % for Class 12 Physics and Electrical Engineering.",
    url: "/tools/transformer-calculator",
    type: "website",
  },
};

export default function TransformerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
