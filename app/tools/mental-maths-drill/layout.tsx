import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "60-Second Mental Maths Speed Drill (SSC / Bank / CAT) | FormSeva Hub",
  description:
    "Boost your calculation speed for SSC, Bank, CAT, and placement aptitude tests with a 60-second Mental Maths Speed Drill.",
  keywords: [
    "mental maths speed test online",
    "ssc bank calculation speed drill",
    "fast arithmetic quiz for aptitude",
    "60 second math drill",
  ],
  alternates: { canonical: "/tools/mental-maths-drill" },
};

export default function MentalMathsDrillLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
