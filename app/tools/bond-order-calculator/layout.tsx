import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MOT Bond Order & Formal Charge Calculator",
  description:
    "Calculate Molecular Orbital Theory Bond Order (Nb - Na)/2, Magnetic Nature, and Atomic Formal Charge V - N - B/2 for JEE & NEET Chemistry.",
  keywords: [
    "bond order calculator molecular orbital theory",
    "formal charge calculator chemistry",
    "jee neet chemical bonding",
  ],
  alternates: { canonical: "/tools/bond-order-calculator" },
  openGraph: {
    title: "MOT Bond Order & Formal Charge Calculator",
    description: "Calculate Molecular Orbital Theory Bond Order (Nb - Na)/2, Magnetic Nature, and Atomic Formal Charge V - N - B/2 for JEE & NEET Chemistry.",
    url: "/tools/bond-order-calculator",
    type: "website",
  },
};

export default function BondOrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
