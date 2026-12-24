import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gray Code, BCD & Excess-3 Converter",
  description:
    "Convert Decimal or Binary numbers to Reflected Gray Code, 8421 BCD, and Excess-3 (XS-3) codes for Digital Logic Design (DLD) & COA exams.",
  keywords: [
    "binary to gray code converter",
    "bcd excess 3 code converter",
    "digital logic design calculator",
  ],
  alternates: { canonical: "/tools/gray-bcd-converter" },
  openGraph: {
    title: "Gray Code, BCD & Excess-3 Converter",
    description: "Convert Decimal or Binary numbers to Reflected Gray Code, 8421 BCD, and Excess-3 (XS-3) codes for Digital Logic Design (DLD) & COA exams.",
    url: "/tools/gray-bcd-converter",
    type: "website",
  },
};

export default function GrayBcdLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
