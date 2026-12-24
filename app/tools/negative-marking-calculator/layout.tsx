import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competitive Exam Negative Marking Calculator",
  description:
    "Calculate exact exam score, negative deduction, and accuracy percentage for JEE, NEET, GPSC, SSC, and UPSC with presets (+4/-1, +1/-0.25, +2/-0.66).",
  keywords: [
    "negative marking calculator jee neet",
    "gpsc ssc negative marks calculator",
    "exam accuracy and score calculator",
    "competitive exam marks estimator",
  ],
  alternates: { canonical: "/tools/negative-marking-calculator" },
  openGraph: {
    title: "Competitive Exam Negative Marking Calculator",
    description: "Calculate exact exam score, negative deduction, and accuracy percentage for JEE, NEET, GPSC, SSC, and UPSC with presets (+4/-1, +1/-0.25, +2/-0.66).",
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
