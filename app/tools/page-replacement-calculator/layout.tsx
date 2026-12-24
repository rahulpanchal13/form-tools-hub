import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OS Page Replacement (FIFO & LRU) Calculator",
  description:
    "Simulate FIFO and LRU Page Replacement algorithms step-by-step to find Page Faults, Page Hits, Hit Ratio, and Fault Ratio for Operating Systems exams.",
  keywords: [
    "page replacement calculator fifo lru",
    "page fault hit ratio calculator",
    "operating systems memory management",
  ],
  alternates: { canonical: "/tools/page-replacement-calculator" },
  openGraph: {
    title: "OS Page Replacement (FIFO & LRU) Calculator",
    description: "Simulate FIFO and LRU Page Replacement algorithms step-by-step to find Page Faults, Page Hits, Hit Ratio, and Fault Ratio for Operating Systems exams.",
    url: "/tools/page-replacement-calculator",
    type: "website",
  },
};

export default function PageReplacementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
