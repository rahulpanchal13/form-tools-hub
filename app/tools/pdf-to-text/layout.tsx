import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF to Text Extractor (Copy Text from PDF Free)",
  description:
    "Extract and copy clean text from any PDF notes, syllabus, or e-book locally in your browser. Download as .txt or copy in 1 click with zero server upload.",
  keywords: [
    "pdf to text extractor online free",
    "copy text from pdf online",
    "extract notes from pdf to txt",
    "pdf text reader browser",
  ],
  alternates: { canonical: "/tools/pdf-to-text" },
  openGraph: {
    title: "PDF to Text Extractor (Copy Text from PDF Free)",
    description: "Extract and copy clean text from any PDF notes, syllabus, or e-book locally in your browser. Download as .txt or copy in 1 click with zero server upload.",
    url: "/tools/pdf-to-text",
    type: "website",
  },
};

export default function PdfToTextLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
