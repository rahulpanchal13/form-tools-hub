import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Document Verification (DV) Checklist — OJAS, GPSC, SSC",
  description:
    "Interactive Document Verification checklist for govt exams (10th, 12th, LC, Caste, Non-Creamy Layer, EWS, Aadhar). Save progress & print.",
  keywords: [
    "document verification checklist",
    "gpsc dv documents list",
    "ssc document verification list",
    "ojas document checklist",
  ],
  alternates: { canonical: "/tools/dv-checklist" },
  openGraph: {
    title: "Exam Document Verification (DV) Checklist — OJAS, GPSC, SSC",
    description: "Interactive Document Verification checklist for govt exams (10th, 12th, LC, Caste, Non-Creamy Layer, EWS, Aadhar). Save progress & print.",
    url: "/tools/dv-checklist",
    type: "website",
  },
};

export default function DvChecklistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
