import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "8086 Physical Address (Segment:Offset) Calculator",
  description:
    "Calculate 20-bit Physical Memory Address (Segment × 16 + Offset) from 16-bit Hexadecimal Segment and Offset registers for 8086 Microprocessor labs.",
  keywords: [
    "8086 physical address calculator",
    "segment offset hex to 20 bit address",
    "microprocessor 8086 lab calculator",
  ],
  alternates: { canonical: "/tools/x86-address-calculator" },
  openGraph: {
    title: "8086 Physical Address (Segment:Offset) Calculator",
    description: "Calculate 20-bit Physical Memory Address (Segment × 16 + Offset) from 16-bit Hexadecimal Segment and Offset registers for 8086 Microprocessor labs.",
    url: "/tools/x86-address-calculator",
    type: "website",
  },
};

export default function X86AddressLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
