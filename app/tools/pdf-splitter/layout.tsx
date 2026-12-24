import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Page Splitter & Page Remover — Free Online",
  description:
    "Extract specific pages or remove unwanted pages from any PDF file in your browser. 100% private, zero upload, zero watermark.",
  keywords: [
    "pdf page splitter",
    "remove pages from pdf",
    "extract pdf pages online free",
    "delete pdf page",
  ],
  alternates: { canonical: "/tools/pdf-splitter" },
  openGraph: {
    title: "PDF Page Splitter & Page Remover — Free Online",
    description: "Extract specific pages or remove unwanted pages from any PDF file in your browser. 100% private, zero upload, zero watermark.",
    url: "/tools/pdf-splitter",
    type: "website",
  },
};

export default function PdfSplitterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
