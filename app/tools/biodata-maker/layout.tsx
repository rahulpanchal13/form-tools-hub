import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Instant Biodata & Resume PDF Maker — Free",
  description:
    "Create and print/save a clean 1-page job or sarkari biodata PDF in 1 minute without login or watermarks.",
  keywords: ["biodata maker pdf", "free resume pdf maker", "job biodata format", "simple biodata generator"],
  alternates: { canonical: "/tools/biodata-maker" },
  openGraph: {
    title: "Instant Biodata & Resume PDF Maker — Free",
    description: "Create and print/save a clean 1-page job or sarkari biodata PDF in 1 minute without login or watermarks.",
    url: "/tools/biodata-maker",
    type: "website",
  },
};

export default function BiodataMakerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
