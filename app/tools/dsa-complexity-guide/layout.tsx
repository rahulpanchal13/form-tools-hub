import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DSA Big-O Time & Space Complexity Cheatsheet",
  description:
    "Searchable Big-O Time and Space Complexity reference for Sorting, Searching, Arrays, Linked Lists, Trees, Graphs, and Hash Tables — for CS/IT students.",
  keywords: [
    "big o complexity cheatsheet dsa",
    "sorting algorithms time space complexity",
    "data structures complexity table",
    "coding interview big o quick reference",
  ],
  alternates: { canonical: "/tools/dsa-complexity-guide" },
  openGraph: {
    title: "DSA Big-O Time & Space Complexity Cheatsheet",
    description: "Searchable Big-O Time and Space Complexity reference for Sorting, Searching, Arrays, Linked Lists, Trees, Graphs, and Hash Tables — for CS/IT students.",
    url: "/tools/dsa-complexity-guide",
    type: "website",
  },
};

export default function DsaComplexityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
