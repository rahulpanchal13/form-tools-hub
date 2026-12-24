import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Formal Email Template Generator",
  description:
    "Generate polite, ready-to-send emails to College Professors, HOD, or Internship HR for LOR, Internship Inquiry, Assignment Extension, or Fee Receipt.",
  keywords: [
    "email to professor template student",
    "internship inquiry email generator",
    "lor recommendation letter request email",
    "assignment extension email format",
  ],
  alternates: { canonical: "/tools/student-email-maker" },
  openGraph: {
    title: "Student Formal Email Template Generator",
    description: "Generate polite, ready-to-send emails to College Professors, HOD, or Internship HR for LOR, Internship Inquiry, Assignment Extension, or Fee Receipt.",
    url: "/tools/student-email-maker",
    type: "website",
  },
};

export default function StudentEmailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
