import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prime Factorization & Euler Totient φ(n) Calculator | FormSeva Hub",
  description:
    "Factorize any positive integer into prime powers, count positive divisors τ(n), sum divisors σ(n), and compute Euler's Totient φ(n) for Discrete Maths.",
  keywords: [
    "prime factorization calculator",
    "euler totient phi(n) calculator",
    "discrete mathematics number theory",
  ],
  alternates: { canonical: "/tools/prime-totient-calculator" },
};

export default function PrimeTotientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
