import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Discrete Maths Set Operations (A ∪ B, A ∩ B)",
  description:
    "Compute Set Union (A ∪ B), Intersection (A ∩ B), Difference (A − B), Symmetric Difference (A Δ B), and Power Set size 2ⁿ for Discrete Maths.",
  keywords: [
    "set theory union intersection calculator",
    "discrete mathematics set operations",
    "symmetric difference power set calculator",
  ],
  alternates: { canonical: "/tools/set-theory-calculator" },
  openGraph: {
    title: "Discrete Maths Set Operations (A ∪ B, A ∩ B)",
    description: "Compute Set Union (A ∪ B), Intersection (A ∩ B), Difference (A − B), Symmetric Difference (A Δ B), and Power Set size 2ⁿ for Discrete Maths.",
    url: "/tools/set-theory-calculator",
    type: "website",
  },
};

export default function SetTheoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
