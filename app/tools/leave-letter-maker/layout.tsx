import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Leave Application & Bonafide Letter Generator",
  description:
    "Generate formal Medical Leave, Exam/Event Leave, or Bonafide Certificate request letters for school and college in 1 minute. Copy or save as PDF.",
  keywords: [
    "college leave application generator",
    "bonafide certificate request letter format",
    "medical leave letter for college student",
    "school leave application maker",
  ],
  alternates: { canonical: "/tools/leave-letter-maker" },
  openGraph: {
    title: "College Leave Application & Bonafide Letter Generator",
    description: "Generate formal Medical Leave, Exam/Event Leave, or Bonafide Certificate request letters for school and college in 1 minute. Copy or save as PDF.",
    url: "/tools/leave-letter-maker",
    type: "website",
  },
};

export default function LeaveLetterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
