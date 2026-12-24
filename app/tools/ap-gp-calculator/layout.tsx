import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AP & GP Sequence Sum Calculator",
  description:
    "Calculate n-th term (an) and Sum of n terms (Sn) for Arithmetic Progression (AP), Geometric Progression (GP), and Infinite GP for Class 11 Maths & JEE.",
  keywords: [
    "arithmetic geometric progression ap gp calculator",
    "nth term sum of n terms calculator",
    "infinite gp sum calculator",
  ],
  alternates: { canonical: "/tools/ap-gp-calculator" },
  openGraph: {
    title: "AP & GP Sequence Sum Calculator",
    description: "Calculate n-th term (an) and Sum of n terms (Sn) for Arithmetic Progression (AP), Geometric Progression (GP), and Infinite GP for Class 11 Maths & JEE.",
    url: "/tools/ap-gp-calculator",
    type: "website",
  },
};

export default function ApGpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
