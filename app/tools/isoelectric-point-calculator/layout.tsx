import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amino Acid Isoelectric Point (pI) Calculator",
  description:
    "Calculate Isoelectric Point pI = (pKa1 + pKa2)/2 for neutral amino acids and predict predominant net charge (+, 0, -) at any target pH.",
  keywords: [
    "isoelectric point pi calculator",
    "amino acid pka1 pka2 net charge",
    "biochemistry neet chemistry",
  ],
  alternates: { canonical: "/tools/isoelectric-point-calculator" },
  openGraph: {
    title: "Amino Acid Isoelectric Point (pI) Calculator",
    description: "Calculate Isoelectric Point pI = (pKa1 + pKa2)/2 for neutral amino acids and predict predominant net charge (+, 0, -) at any target pH.",
    url: "/tools/isoelectric-point-calculator",
    type: "website",
  },
};

export default function IsoelectricPointLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
