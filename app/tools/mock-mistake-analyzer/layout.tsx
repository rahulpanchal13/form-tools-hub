import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mock Test Mistake Analyzer (Silly vs Conceptual)",
  description:
    "Log mock test mistakes by category (Silly Error, Conceptual Gap, Formula Forgot, Time Pressure) to pinpoint where exam marks leak.",
  keywords: [
    "mock test mistake analyzer",
    "jee neet error log tracker",
    "silly mistakes vs conceptual gaps",
  ],
  alternates: { canonical: "/tools/mock-mistake-analyzer" },
  openGraph: {
    title: "Mock Test Mistake Analyzer (Silly vs Conceptual)",
    description: "Log mock test mistakes by category (Silly Error, Conceptual Gap, Formula Forgot, Time Pressure) to pinpoint where exam marks leak.",
    url: "/tools/mock-mistake-analyzer",
    type: "website",
  },
};

export default function MockMistakeAnalyzerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
