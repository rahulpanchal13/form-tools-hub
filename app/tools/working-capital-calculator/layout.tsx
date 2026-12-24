import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Working Capital & Cash Conversion Cycle Calculator",
  description:
    "Calculate Net Working Capital, Current Ratio, Quick Ratio, and Cash Conversion Cycle (DIO + DSO - DPO) for Commerce, BBA, MBA & CA exams.",
  keywords: [
    "working capital calculator",
    "cash conversion cycle calculator",
    "current ratio quick ratio commerce",
  ],
  alternates: { canonical: "/tools/working-capital-calculator" },
  openGraph: {
    title: "Working Capital & Cash Conversion Cycle Calculator",
    description: "Calculate Net Working Capital, Current Ratio, Quick Ratio, and Cash Conversion Cycle (DIO + DSO - DPO) for Commerce, BBA, MBA & CA exams.",
    url: "/tools/working-capital-calculator",
    type: "website",
  },
};

export default function WorkingCapitalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
