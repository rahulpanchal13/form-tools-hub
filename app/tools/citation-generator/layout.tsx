import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "APA, MLA & IEEE Citation Generator for Projects",
  description:
    "Generate accurate APA 7th, MLA 9th, and IEEE citations and bibliography references for college projects, research papers, websites, and books.",
  keywords: [
    "apa citation generator free",
    "ieee reference generator for project report",
    "mla citation maker online",
    "college project bibliography generator",
  ],
  alternates: { canonical: "/tools/citation-generator" },
  openGraph: {
    title: "APA, MLA & IEEE Citation Generator for Projects",
    description: "Generate accurate APA 7th, MLA 9th, and IEEE citations and bibliography references for college projects, research papers, websites, and books.",
    url: "/tools/citation-generator",
    type: "website",
  },
};

export default function CitationGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
