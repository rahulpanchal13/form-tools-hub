import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Assignment & Practical Front Page PDF Maker",
  description:
    "Create a clean, printable A4 Assignment, Lab Practical, or Project Front Page PDF for college submission in 1 minute. Free & no watermark.",
  keywords: [
    "assignment front page maker",
    "college practical cover page pdf",
    "lab manual front page generator",
    "gtu assignment front page",
  ],
  alternates: { canonical: "/tools/front-page-maker" },
  openGraph: {
    title: "College Assignment & Practical Front Page PDF Maker",
    description: "Create a clean, printable A4 Assignment, Lab Practical, or Project Front Page PDF for college submission in 1 minute. Free & no watermark.",
    url: "/tools/front-page-maker",
    type: "website",
  },
};

export default function FrontPageMakerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
