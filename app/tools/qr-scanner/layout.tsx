import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QR Code Reader & Scanner (From Uploaded Image)",
  description:
    "Scan and decode QR codes from admit cards, marksheets, or screenshots locally in your browser. Copy text or open links in 1 click.",
  keywords: [
    "qr code reader from image online",
    "scan qr code from screenshot",
    "decode qr code browser free",
    "admit card qr scanner",
  ],
  alternates: { canonical: "/tools/qr-scanner" },
  openGraph: {
    title: "QR Code Reader & Scanner (From Uploaded Image)",
    description: "Scan and decode QR codes from admit cards, marksheets, or screenshots locally in your browser. Copy text or open links in 1 click.",
    url: "/tools/qr-scanner",
    type: "website",
  },
};

export default function QrScannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
