import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bonafide / TC / Fee Structure Letter Maker",
  description:
    "Generate a ready-to-print application letter for College/School Bonafide Certificate, Transfer Certificate (TC), or Fee Structure for Scholarship, Bank Loan, or Bus Pass.",
  keywords: [
    "bonafide certificate application letter format",
    "college transfer certificate letter maker",
    "scholarship fee structure request letter",
    "student bonafide application pdf",
  ],
  alternates: { canonical: "/tools/bonafide-letter-maker" },
  openGraph: {
    title: "Bonafide / TC / Fee Structure Letter Maker",
    description: "Generate a ready-to-print application letter for College/School Bonafide Certificate, Transfer Certificate (TC), or Fee Structure for Scholarship, Bank Loan, or Bus Pass.",
    url: "/tools/bonafide-letter-maker",
    type: "website",
  },
};

export default function BonafideLetterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
