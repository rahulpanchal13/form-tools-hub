import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text & Code Compare (Diff Checker Online)",
  description:
    "Compare two versions of text, essays, or code line-by-line and highlight added or removed lines locally in your browser.",
  keywords: [
    "text compare diff checker online",
    "compare two essays or code files",
    "line by line text diff tool",
    "assignment version compare",
  ],
  alternates: { canonical: "/tools/text-diff" },
  openGraph: {
    title: "Text & Code Compare (Diff Checker Online)",
    description: "Compare two versions of text, essays, or code line-by-line and highlight added or removed lines locally in your browser.",
    url: "/tools/text-diff",
    type: "website",
  },
};

export default function TextDiffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
