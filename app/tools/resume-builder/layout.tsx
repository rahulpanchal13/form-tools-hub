import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ATS-Friendly Student Resume / CV PDF Builder",
  description:
    "Build a clean, 1-page ATS-friendly Fresher Resume / CV PDF for college placements and internships in 1 minute. 100% free with zero watermarks.",
  keywords: [
    "fresher resume builder pdf free",
    "ats friendly student resume maker",
    "college placement cv generator",
    "internship resume maker online",
  ],
  alternates: { canonical: "/tools/resume-builder" },
  openGraph: {
    title: "ATS-Friendly Student Resume / CV PDF Builder",
    description: "Build a clean, 1-page ATS-friendly Fresher Resume / CV PDF for college placements and internships in 1 minute. 100% free with zero watermarks.",
    url: "/tools/resume-builder",
    type: "website",
  },
};

export default function ResumeBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
