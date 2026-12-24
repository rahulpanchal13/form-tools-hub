import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free QR Code Generator (Link, Resume, Text & UPI Payment QR)",
  description:
    "Generate high-resolution QR codes for website links, Google Drive resume folders, plain text, or UPI payments in your browser. 100% free & private.",
  keywords: [
    "qr code generator free",
    "upi qr code generator",
    "resume link qr code",
    "create qr code online",
  ],
  alternates: { canonical: "/tools/qr-generator" },
  openGraph: {
    title: "Free QR Code Generator (Link, Resume, Text & UPI Payment QR)",
    description: "Generate high-resolution QR codes for website links, Google Drive resume folders, plain text, or UPI payments in your browser. 100% free & private.",
    url: "/tools/qr-generator",
    type: "website",
  },
};

export default function QrGeneratorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
