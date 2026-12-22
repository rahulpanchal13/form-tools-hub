import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Permutation & Combination Calculator (nPr, nCr, n!) | FormSeva Hub",
  description:
    "Calculate Permutation (nPr), Combination (nCr), and Factorial (n!) instantly for Class 11–12 Maths, JEE, CAT, and placement aptitude tests.",
  keywords: [
    "permutation and combination calculator",
    "ncr and npr calculator online",
    "factorial calculator n!",
    "probability aptitude calculator",
  ],
  alternates: { canonical: "/tools/permutation-combination" },
};

export default function PermutationCombinationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
