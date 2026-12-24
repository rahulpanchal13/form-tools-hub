import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CRC (Cyclic Redundancy Check) Frame Generator",
  description:
    "Compute CRC Remainder and Transmitted Binary Frame using Modulo-2 polynomial division for Computer Networks & GATE exams.",
  keywords: [
    "crc calculator cyclic redundancy check",
    "modulo 2 binary division calculator",
    "computer networks error detection",
  ],
  alternates: { canonical: "/tools/crc-frame-calculator" },
  openGraph: {
    title: "CRC (Cyclic Redundancy Check) Frame Generator",
    description: "Compute CRC Remainder and Transmitted Binary Frame using Modulo-2 polynomial division for Computer Networks & GATE exams.",
    url: "/tools/crc-frame-calculator",
    type: "website",
  },
};

export default function CrcFrameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
