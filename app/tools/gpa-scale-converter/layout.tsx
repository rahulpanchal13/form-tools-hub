import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 GPA to 4.0 GPA Converter (CGPA & Percentage to US/German GPA)",
  description:
    "Free 10 GPA to 4.0 GPA converter. Convert Indian 10-point CGPA or Percentage to 4.0 US GPA scale and German Modified Bavarian GPA for MS, MBA & abroad applications.",
  keywords: [
    "10 gpa to 4 gpa converter",
    "cgpa converter from 10 to 4",
    "convert 10 point cgpa to 4.0 gpa",
    "indian percentage to us gpa converter",
    "german gpa calculator bavarian formula",
  ],
  alternates: { canonical: "/tools/gpa-scale-converter" },
  openGraph: {
    title: "10 GPA to 4.0 GPA Converter (CGPA & Percentage to US/German GPA)",
    description:
      "Free 10 GPA to 4.0 GPA converter. Convert Indian 10-point CGPA or Percentage to 4.0 US GPA scale and German Modified Bavarian GPA for MS, MBA & abroad applications.",
    url: "/tools/gpa-scale-converter",
    type: "website",
  },
};

export default function GpaScaleConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
