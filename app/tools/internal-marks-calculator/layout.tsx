import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Passing & Internal/External Marks Calculator",
  description:
    "Calculate minimum external exam marks needed to pass or score A/B grades based on your internal/mid-sem marks for GTU, Gujarat University, and colleges.",
  keywords: [
    "gtu passing marks calculator",
    "internal external passing marks calculator",
    "how many marks needed in external exam",
    "college grade marks calculator",
  ],
  alternates: { canonical: "/tools/internal-marks-calculator" },
  openGraph: {
    title: "College Passing & Internal/External Marks Calculator",
    description: "Calculate minimum external exam marks needed to pass or score A/B grades based on your internal/mid-sem marks for GTU, Gujarat University, and colleges.",
    url: "/tools/internal-marks-calculator",
    type: "website",
  },
};

export default function InternalMarksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
