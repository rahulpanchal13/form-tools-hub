import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Signature Maker (Draw & Download PNG / 15KB JPG)",
  description:
    "Draw your digital signature on screen using finger or mouse and download as Transparent PNG or 15KB/20KB White-BG JPG for OJAS, SSC, UPSC, and PDFs.",
  keywords: [
    "digital signature maker online",
    "draw signature online free",
    "transparent png signature",
    "signature 15kb jpg ojas",
  ],
  alternates: { canonical: "/tools/digital-signature" },
  openGraph: {
    title: "Digital Signature Maker (Draw & Download PNG / 15KB JPG)",
    description: "Draw your digital signature on screen using finger or mouse and download as Transparent PNG or 15KB/20KB White-BG JPG for OJAS, SSC, UPSC, and PDFs.",
    url: "/tools/digital-signature",
    type: "website",
  },
};

export default function DigitalSignatureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
