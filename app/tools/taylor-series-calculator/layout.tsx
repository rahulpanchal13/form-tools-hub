import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Taylor & Maclaurin Series Error Calculator",
  description:
    "Compare Maclaurin polynomial approximations for e^x, sin(x), cos(x), and ln(1+x) up to N terms against the exact value.",
  keywords: [
    "taylor series calculator",
    "maclaurin series truncation error",
    "engineering maths series approximation",
  ],
  alternates: { canonical: "/tools/taylor-series-calculator" },
  openGraph: {
    title: "Taylor & Maclaurin Series Error Calculator",
    description: "Compare Maclaurin polynomial approximations for e^x, sin(x), cos(x), and ln(1+x) up to N terms against the exact value.",
    url: "/tools/taylor-series-calculator",
    type: "website",
  },
};

export default function TaylorSeriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
