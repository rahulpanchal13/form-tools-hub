import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exact KB PDF Compressor (100KB, 200KB, 500KB) — Free Online",
  description:
    "Compress PDF marksheets and certificates under 100KB, 200KB, or 500KB for OJAS, GPSC, SSC, UPSC, and college portals. 100% private in your browser.",
  keywords: [
    "compress pdf to 200kb",
    "pdf compressor in kb",
    "reduce pdf size 100kb",
    "compress marksheet pdf 500kb",
  ],
  alternates: { canonical: "/tools/pdf-compressor" },
  openGraph: {
    title: "Exact KB PDF Compressor (100KB, 200KB, 500KB) — Free Online",
    description: "Compress PDF marksheets and certificates under 100KB, 200KB, or 500KB for OJAS, GPSC, SSC, UPSC, and college portals. 100% private in your browser.",
    url: "/tools/pdf-compressor",
    type: "website",
  },
};

export default function PdfCompressorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
