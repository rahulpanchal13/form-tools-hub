import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markdown Notes to Clean PDF & HTML Previewer",
  description:
    "Write Markdown study notes or README.md files with live preview, copy HTML, or save cleanly as an A4 PDF in 1 click.",
  keywords: [
    "markdown to pdf online free",
    "markdown live previewer",
    "readme md editor and preview",
    "markdown notes to html",
  ],
  alternates: { canonical: "/tools/markdown-notes" },
  openGraph: {
    title: "Markdown Notes to Clean PDF & HTML Previewer",
    description: "Write Markdown study notes or README.md files with live preview, copy HTML, or save cleanly as an A4 PDF in 1 click.",
    url: "/tools/markdown-notes",
    type: "website",
  },
};

export default function MarkdownNotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
