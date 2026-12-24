import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thumb Impression & Hand-Written Declaration Resizer (IBPS, SBI, NEET)",
  description:
    "Resize Left Thumb Impression (240x240 px, 20-50KB) and Hand-Written Declaration (800x400 px, 50-100KB) for IBPS, SBI, RRB, and NEET forms.",
  keywords: [
    "ibps left thumb impression resizer",
    "ibps hand written declaration resizer",
    "240x240 thumb impression",
    "800x400 declaration 50kb to 100kb",
  ],
  alternates: { canonical: "/tools/thumb-declaration" },
  openGraph: {
    title: "Thumb Impression & Hand-Written Declaration Resizer (IBPS, SBI, NEET)",
    description: "Resize Left Thumb Impression (240x240 px, 20-50KB) and Hand-Written Declaration (800x400 px, 50-100KB) for IBPS, SBI, RRB, and NEET forms.",
    url: "/tools/thumb-declaration",
    type: "website",
  },
};

export default function ThumbDeclarationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
