import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam, Scholarship & Internship Application Tracker",
  description:
    "Keep track of your sarkari exam forms, scholarship applications, and internship deadlines with Application ID and live status locally in your browser.",
  keywords: [
    "scholarship application tracker",
    "exam form application id tracker",
    "student internship tracker online",
    "sarkari form status checklist",
  ],
  alternates: { canonical: "/tools/application-tracker" },
  openGraph: {
    title: "Exam, Scholarship & Internship Application Tracker",
    description: "Keep track of your sarkari exam forms, scholarship applications, and internship deadlines with Application ID and live status locally in your browser.",
    url: "/tools/application-tracker",
    type: "website",
  },
};

export default function ApplicationTrackerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
