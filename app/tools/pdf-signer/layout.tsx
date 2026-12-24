import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF Signer — Place Digital Signature on PDF Online Free",
  description:
    "Add your digital signature image onto any page of a PDF document right in your browser. No print or scan needed. 100% private.",
  keywords: [
    "sign pdf online free",
    "add signature to pdf",
    "pdf signer tool",
    "place signature on pdf",
  ],
  alternates: { canonical: "/tools/pdf-signer" },
  openGraph: {
    title: "PDF Signer — Place Digital Signature on PDF Online Free",
    description: "Add your digital signature image onto any page of a PDF document right in your browser. No print or scan needed. 100% private.",
    url: "/tools/pdf-signer",
    type: "website",
  },
};

export default function PdfSignerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
