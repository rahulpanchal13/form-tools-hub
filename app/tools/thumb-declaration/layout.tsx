import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thumb Impression Resizer Online & Declaration Maker (IBPS, SBI, NEET)",
  description:
    "Resize and clean Left Thumb Impression online (240×240 px, 20–50 KB) and Hand-Written Declaration (800×400 px, 50–100 KB) for IBPS, SBI, RRB & NEET forms. Free, no login.",
  keywords: [
    "thumb impression online",
    "thumb impression resizer online",
    "ibps left thumb impression resizer",
    "ibps hand written declaration resizer",
    "240x240 thumb impression",
  ],
  alternates: { canonical: "/tools/thumb-declaration" },
  openGraph: {
    title: "Thumb Impression Resizer Online & Declaration Maker (IBPS, SBI, NEET)",
    description:
      "Resize and clean Left Thumb Impression online (240×240 px, 20–50 KB) and Hand-Written Declaration (800×400 px, 50–100 KB) for IBPS, SBI, RRB & NEET forms. Free, no login.",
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
