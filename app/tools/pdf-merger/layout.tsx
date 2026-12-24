import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free PDF Merger & Page Reorder — 100% Private",
  description:
    "Merge multiple PDF marksheets, certificates, and documents into one single PDF in your browser without uploading files to any server.",
  keywords: ["pdf merger online free", "combine pdf files", "merge marksheet pdf", "private pdf merger"],
  alternates: { canonical: "/tools/pdf-merger" },
  openGraph: {
    title: "Free PDF Merger & Page Reorder — 100% Private",
    description: "Merge multiple PDF marksheets, certificates, and documents into one single PDF in your browser without uploading files to any server.",
    url: "/tools/pdf-merger",
    type: "website",
  },
};

export default function PdfMergerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
