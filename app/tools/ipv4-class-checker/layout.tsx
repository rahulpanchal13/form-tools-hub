import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IPv4 Class, RFC1918 Private & Binary Checker",
  description:
    "Identify IPv4 Address Class (A, B, C, D, E), RFC 1918 Private vs Public scope, Loopback/APIPA status, and 32-bit binary representation.",
  keywords: [
    "ipv4 class checker private public",
    "ip address to binary converter",
    "computer networks ipv4 classful",
  ],
  alternates: { canonical: "/tools/ipv4-class-checker" },
  openGraph: {
    title: "IPv4 Class, RFC1918 Private & Binary Checker",
    description: "Identify IPv4 Address Class (A, B, C, D, E), RFC 1918 Private vs Public scope, Loopback/APIPA status, and 32-bit binary representation.",
    url: "/tools/ipv4-class-checker",
    type: "website",
  },
};

export default function Ipv4ClassLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
