import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transformer Turns Ratio & Efficiency Calculator | FormSeva Hub",
  description:
    "Calculate Transformer Secondary Voltage V2, Current I2, Turns Ratio, and Efficiency % for Class 12 Physics and Electrical Engineering.",
  keywords: [
    "transformer turns ratio calculator",
    "transformer efficiency calculation physics",
    "step up step down transformer calculator",
    "electrical engineering transformer",
  ],
  alternates: { canonical: "/tools/transformer-calculator" },
};

export default function TransformerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
