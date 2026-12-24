import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab Practical Report & Result Sheet Maker",
  description:
    "Create clean printable A4 Lab Practical Reports with Aim, Apparatus, Formula, Observation Summary, and Result & Conclusion for college journals.",
  keywords: [
    "lab report maker printable pdf",
    "practical journal format generator",
    "aim apparatus formula result pdf",
    "college lab file generator",
  ],
  alternates: { canonical: "/tools/lab-report-maker" },
  openGraph: {
    title: "Lab Practical Report & Result Sheet Maker",
    description: "Create clean printable A4 Lab Practical Reports with Aim, Apparatus, Formula, Observation Summary, and Result & Conclusion for college journals.",
    url: "/tools/lab-report-maker",
    type: "website",
  },
};

export default function LabReportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
