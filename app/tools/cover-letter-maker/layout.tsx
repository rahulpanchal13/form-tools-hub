import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internship & Scholarship Cover Letter Maker",
  description:
    "Generate a clean 1-page Internship, Fresher Job, or Scholarship Cover Letter and save as PDF or copy text — 100% offline with zero data upload.",
  keywords: [
    "internship cover letter maker student",
    "scholarship cover letter generator pdf",
    "fresher job cover letter template",
    "student cover letter builder",
  ],
  alternates: { canonical: "/tools/cover-letter-maker" },
  openGraph: {
    title: "Internship & Scholarship Cover Letter Maker",
    description: "Generate a clean 1-page Internship, Fresher Job, or Scholarship Cover Letter and save as PDF or copy text — 100% offline with zero data upload.",
    url: "/tools/cover-letter-maker",
    type: "website",
  },
};

export default function CoverLetterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
