import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Attempt-Rate vs Accuracy Score Simulator | FormSeva Hub",
  description:
    "Simulate expected exam scores under negative marking across varying Attempt Rates (%) and Accuracy (%) for JEE, NEET, GATE, SSC & UPSC.",
  keywords: [
    "attempt rate accuracy score simulator",
    "negative marking exam strategy calculator",
    "jee neet gate expected marks",
  ],
  alternates: { canonical: "/tools/attempt-accuracy-simulator" },
};

export default function AttemptAccuracyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
