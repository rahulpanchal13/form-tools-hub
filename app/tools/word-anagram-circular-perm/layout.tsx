import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Word Anagram Permutations & Circular Arrangement",
  description:
    "Count distinct permutations of words with repeated letters (like MISSISSIPPI) using n! / (p! q! ...) and circular arrangements (n - 1)!.",
  keywords: [
    "anagram permutation calculator repeated letters",
    "circular permutation (n-1)! calculator",
    "combinatorics jee maths",
  ],
  alternates: { canonical: "/tools/word-anagram-circular-perm" },
  openGraph: {
    title: "Word Anagram Permutations & Circular Arrangement",
    description: "Count distinct permutations of words with repeated letters (like MISSISSIPPI) using n! / (p! q! ...) and circular arrangements (n - 1)!.",
    url: "/tools/word-anagram-circular-perm",
    type: "website",
  },
};

export default function WordAnagramCircularLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
