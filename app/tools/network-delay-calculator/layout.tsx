import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Network Transmission & Propagation Delay Calculator | FormSeva Hub",
  description:
    "Calculate Packet Transmission Delay (L/R), Propagation Delay (d/s), End-to-End Delay, and Bandwidth-Delay Product (BDP) for Computer Networks.",
  keywords: [
    "transmission delay propagation delay calculator",
    "bandwidth delay product calculator",
    "computer networks gate engineering",
  ],
  alternates: { canonical: "/tools/network-delay-calculator" },
};

export default function NetworkDelayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
