import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Essay Readability & Repeated Words Checker | FormSeva Hub",
  description:
    "Check Flesch Reading Ease score, average sentence length, and most repeated words in your essay, SOP, or college assignment locally.",
  keywords: [
    "essay readability checker free",
    "repeated word finder online",
    "flesch reading ease calculator",
    "sop assignment checker",
  ],
  alternates: { canonical: "/tools/readability-checker" },
};

export default function ReadabilityCheckerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
