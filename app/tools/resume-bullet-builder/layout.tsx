import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Placement Resume Bullet Point & Action Verb Builder",
  description:
    "Turn student projects and internships into strong ATS-friendly resume bullet points using Action Verb + Task + Impact format — 100% offline.",
  keywords: [
    "resume bullet point generator student",
    "ats action verbs resume builder",
    "fresher project bullet points maker",
    "internship resume impact statement",
  ],
  alternates: { canonical: "/tools/resume-bullet-builder" },
  openGraph: {
    title: "Placement Resume Bullet Point & Action Verb Builder",
    description: "Turn student projects and internships into strong ATS-friendly resume bullet points using Action Verb + Task + Impact format — 100% offline.",
    url: "/tools/resume-bullet-builder",
    type: "website",
  },
};

export default function ResumeBulletLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
