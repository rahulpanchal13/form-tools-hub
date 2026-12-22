import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10-Point CGPA & Percentage to 4.0 US GPA Converter | FormSeva Hub",
  description:
    "Convert Indian 10-Point CGPA or Percentage to 4.0 US GPA scale (and German Modified Bavarian Formula) for MS, MBA, and abroad university applications.",
  keywords: [
    "convert 10 point cgpa to 4.0 gpa",
    "indian percentage to us gpa converter",
    "german gpa calculator bavarian formula",
    "abroad study gpa converter",
  ],
  alternates: { canonical: "/tools/gpa-scale-converter" },
};

export default function GpaScaleConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
