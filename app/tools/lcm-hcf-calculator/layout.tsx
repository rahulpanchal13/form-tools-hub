import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LCM, HCF / GCD & Prime Factorization Calculator",
  description:
    "Calculate LCM, HCF (GCD), and Prime Factors of 2 or more numbers instantly for school Maths, SSC, GPSC, and aptitude exams.",
  keywords: [
    "lcm and hcf calculator online",
    "gcd calculator with prime factorization",
    "find lcm of multiple numbers",
    "prime factors calculator",
  ],
  alternates: { canonical: "/tools/lcm-hcf-calculator" },
  openGraph: {
    title: "LCM, HCF / GCD & Prime Factorization Calculator",
    description: "Calculate LCM, HCF (GCD), and Prime Factors of 2 or more numbers instantly for school Maths, SSC, GPSC, and aptitude exams.",
    url: "/tools/lcm-hcf-calculator",
    type: "website",
  },
};

export default function LcmHcfLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
