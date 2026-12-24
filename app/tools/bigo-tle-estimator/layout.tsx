import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Competitive Programming Big-O TLE Estimator",
  description:
    "Check whether O(log n), O(n), O(n log n), O(n√n), or O(n²) algorithms pass the ~10⁸ operations/sec Time Limit (TLE) for given input size N.",
  keywords: [
    "big o tle estimator competitive programming",
    "time complexity operations calculator",
    "codeforces leetcode constraints checker",
  ],
  alternates: { canonical: "/tools/bigo-tle-estimator" },
  openGraph: {
    title: "Competitive Programming Big-O TLE Estimator",
    description: "Check whether O(log n), O(n), O(n log n), O(n√n), or O(n²) algorithms pass the ~10⁸ operations/sec Time Limit (TLE) for given input size N.",
    url: "/tools/bigo-tle-estimator",
    type: "website",
  },
};

export default function BigoTleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
