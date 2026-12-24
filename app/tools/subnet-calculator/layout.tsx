import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IPv4 Subnet & CIDR Calculator (CS / Networking Lab)",
  description:
    "Calculate IPv4 Network Address, Broadcast Address, Subnet Mask, Usable Host Range, and Total Hosts from any IP and /CIDR prefix.",
  keywords: [
    "ipv4 subnet calculator cidr",
    "network and broadcast address calculator",
    "subnet mask calculator for students",
    "ccna networking subnetting tool",
  ],
  alternates: { canonical: "/tools/subnet-calculator" },
  openGraph: {
    title: "IPv4 Subnet & CIDR Calculator (CS / Networking Lab)",
    description: "Calculate IPv4 Network Address, Broadcast Address, Subnet Mask, Usable Host Range, and Total Hosts from any IP and /CIDR prefix.",
    url: "/tools/subnet-calculator",
    type: "website",
  },
};

export default function SubnetCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
