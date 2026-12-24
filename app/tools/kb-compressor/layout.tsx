import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exact KB Image Compressor (15KB, 20KB, 50KB, 100KB)",
  description:
    "Compress JPG, PNG, or WebP photos and documents to exact target KB (15KB, 20KB, 50KB, 100KB, 200KB) for OJAS, SSC, UPSC, and govt portals.",
  keywords: ["image compressor in kb", "reduce photo size to 20kb", "15kb photo compressor", "50kb image compressor"],
  alternates: { canonical: "/tools/kb-compressor" },
  openGraph: {
    title: "Exact KB Image Compressor (15KB, 20KB, 50KB, 100KB)",
    description: "Compress JPG, PNG, or WebP photos and documents to exact target KB (15KB, 20KB, 50KB, 100KB, 200KB) for OJAS, SSC, UPSC, and govt portals.",
    url: "/tools/kb-compressor",
    type: "website",
  },
};

export default function KbCompressorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
