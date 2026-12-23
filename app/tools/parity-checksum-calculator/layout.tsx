import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Parity Bit & Hamming Distance Checker | FormSeva Hub",
  description:
    "Compute Even Parity, Odd Parity bit, and Hamming Distance between two binary strings for Computer Networks & Error Detection.",
  keywords: [
    "parity bit calculator even odd",
    "hamming distance binary calculator",
    "computer networks error detection",
  ],
  alternates: { canonical: "/tools/parity-checksum-calculator" },
};

export default function ParityChecksumLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
