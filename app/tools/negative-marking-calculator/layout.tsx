import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Negative Marking Calculator (1/3, 1/4, +4/-1 Presets)",
  description:
    "Free online Negative Marking Calculator for 1/3 (-0.33), 1/4 (-0.25), and +4/-1 exams. Calculate net marks, negative deduction, and accuracy % for UPSC, SSC, MPSC, GPSC, JEE & NEET.",
  keywords: [
    "negative marking calculator",
    "1 3 negative marking calculator",
    "negative marking calculator jee neet",
    "gpsc ssc negative marks calculator",
    "exam accuracy and score calculator",
  ],
  alternates: { canonical: "/tools/negative-marking-calculator" },
  openGraph: {
    title: "Negative Marking Calculator (1/3, 1/4, +4/-1 Presets)",
    description:
      "Free online Negative Marking Calculator for 1/3 (-0.33), 1/4 (-0.25), and +4/-1 exams. Calculate net marks, negative deduction, and accuracy % for UPSC, SSC, MPSC, GPSC, JEE & NEET.",
    url: "/tools/negative-marking-calculator",
    type: "website",
  },
};

export default function NegativeMarkingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
