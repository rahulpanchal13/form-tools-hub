import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subject-Wise Semester SGPA / SPI Calculator | FormSeva Hub",
  description:
    "Calculate your exact semester SGPA / SPI from individual subject credits and letter grades (AA, AB, BB, BC, CC, CD, DD or O, A+, A, B+).",
  keywords: [
    "subject wise sgpa calculator",
    "gtu spi calculator from grades",
    "calculate semester gpa from credits and grades",
    "college grade point calculator",
  ],
  alternates: { canonical: "/tools/subject-sgpa-calculator" },
};

export default function SubjectSgpaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
