import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JPG / PNG to A4 PDF Converter — Free Online",
  description:
    "Convert mobile-scanned documents, marksheets, and photos into a clean A4 PDF ready for government and college portals.",
  keywords: ["jpg to pdf converter", "photo to a4 pdf", "image to pdf free", "scan document to pdf"],
  alternates: { canonical: "/tools/jpg-to-pdf" },
  openGraph: {
    title: "JPG / PNG to A4 PDF Converter — Free Online",
    description: "Convert mobile-scanned documents, marksheets, and photos into a clean A4 PDF ready for government and college portals.",
    url: "/tools/jpg-to-pdf",
    type: "website",
  },
};

export default function JpgToPdfLayout({ children }: { children: React.ReactNode }) {
  return children;
}
