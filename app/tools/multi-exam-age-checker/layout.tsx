import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multi-Exam Age Eligibility Checker (GPSC, UPSC, SSC, IBPS)",
  description:
    "Enter your Date of Birth and Category once to check age eligibility across GPSC, UPSC CSE, SSC CGL, SSC CHSL, IBPS PO, Gujarat Police, and NEET.",
  keywords: [
    "multi exam age eligibility checker",
    "sarkari exam age limit checker by dob",
    "upsc ssc gpsc ibps age eligibility",
    "government job age calculator all exams",
  ],
  alternates: { canonical: "/tools/multi-exam-age-checker" },
  openGraph: {
    title: "Multi-Exam Age Eligibility Checker (GPSC, UPSC, SSC, IBPS)",
    description: "Enter your Date of Birth and Category once to check age eligibility across GPSC, UPSC CSE, SSC CGL, SSC CHSL, IBPS PO, Gujarat Police, and NEET.",
    url: "/tools/multi-exam-age-checker",
    type: "website",
  },
};

export default function MultiExamAgeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
