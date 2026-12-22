import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "APA, MLA & IEEE Citation Generator for Projects | FormSeva Hub",
  description:
    "Generate accurate APA 7th, MLA 9th, and IEEE citations and bibliography references for college projects, research papers, websites, and books.",
  keywords: [
    "apa citation generator free",
    "ieee reference generator for project report",
    "mla citation maker online",
    "college project bibliography generator",
  ],
  alternates: { canonical: "/tools/citation-generator" },
};

export default function CitationGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
