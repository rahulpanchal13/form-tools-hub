import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Essay & Seminar Outline Builder",
  description:
    "Structure descriptive exam essays, college seminars, or reports into Introduction, 3 Body Arguments, Examples, and Conclusion — copy or print as PDF.",
  keywords: [
    "essay outline builder student",
    "seminar presentation outline maker",
    "descriptive exam essay planner",
    "paragraph structure generator",
  ],
  alternates: { canonical: "/tools/essay-outline-builder" },
  openGraph: {
    title: "Essay & Seminar Outline Builder",
    description: "Structure descriptive exam essays, college seminars, or reports into Introduction, 3 Body Arguments, Examples, and Conclusion — copy or print as PDF.",
    url: "/tools/essay-outline-builder",
    type: "website",
  },
};

export default function EssayOutlineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
