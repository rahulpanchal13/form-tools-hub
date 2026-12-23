import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Day & Hostel Shifting Interactive Checklist | FormSeva Hub",
  description:
    "Never forget Admit Card, Original Photo ID, Pens, or Hostel essentials. Interactive Exam Bag & Hostel Packing checklist saved locally in your browser.",
  keywords: [
    "exam day bag checklist admit card id",
    "hostel packing checklist student",
    "competitive exam hall items list",
    "board exam essentials checklist",
  ],
  alternates: { canonical: "/tools/exam-bag-checklist" },
};

export default function ExamBagChecklistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
