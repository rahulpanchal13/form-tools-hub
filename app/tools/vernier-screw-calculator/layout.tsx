import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vernier Calipers & Screw Gauge Calculator",
  description:
    "Calculate Least Count (LC), Main Scale + Vernier/Circular Scale Reading, and Zero Error correction for Class 11 Physics Lab practicals.",
  keywords: [
    "vernier calipers reading calculator",
    "screw gauge micrometer reading calculator",
    "least count zero error physics lab",
  ],
  alternates: { canonical: "/tools/vernier-screw-calculator" },
  openGraph: {
    title: "Vernier Calipers & Screw Gauge Calculator",
    description: "Calculate Least Count (LC), Main Scale + Vernier/Circular Scale Reading, and Zero Error correction for Class 11 Physics Lab practicals.",
    url: "/tools/vernier-screw-calculator",
    type: "website",
  },
};

export default function VernierScrewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
