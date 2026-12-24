import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thesis & Book Page Quote Bookmarks",
  description:
    "Save textbook page numbers, research paper quotes, and chapter references locally in your browser and copy/export for assignments.",
  keywords: [
    "thesis book quote bookmark tool",
    "research paper page reference saver",
    "assignment citation note keeper",
  ],
  alternates: { canonical: "/tools/reading-bookmarks" },
  openGraph: {
    title: "Thesis & Book Page Quote Bookmarks",
    description: "Save textbook page numbers, research paper quotes, and chapter references locally in your browser and copy/export for assignments.",
    url: "/tools/reading-bookmarks",
    type: "website",
  },
};

export default function ReadingBookmarksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
