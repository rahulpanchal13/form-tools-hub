import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Page Numbering & Rotate Pages Tool (Free)",
  description:
    "Add page numbers (1, 2, 3 or Page 1 of N) to your project report or notes PDF, and rotate sideways or upside-down pages 90/180 degrees locally in your browser.",
  keywords: [
    "add page numbers to pdf online free",
    "rotate pdf pages 90 degrees",
    "project report pdf page numbering",
    "pdf page number maker no watermark",
  ],
  alternates: { canonical: "/tools/pdf-page-numbers" },
  openGraph: {
    title: "PDF Page Numbering & Rotate Pages Tool (Free)",
    description: "Add page numbers (1, 2, 3 or Page 1 of N) to your project report or notes PDF, and rotate sideways or upside-down pages 90/180 degrees locally in your browser.",
    url: "/tools/pdf-page-numbers",
    type: "website",
  },
};

export default function PdfPageNumbersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
