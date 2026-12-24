import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Printable A4 Revision & Cornell Notes Maker",
  description:
    "Create clean printable A4 Cornell Notes or 2-Column Exam Formula Cheat-Sheets and save directly as PDF — 100% offline for students.",
  keywords: [
    "cornell notes maker printable pdf",
    "a4 formula cheat sheet generator",
    "exam revision sheet maker student",
    "printable study notes pdf",
  ],
  alternates: { canonical: "/tools/revision-sheet-maker" },
  openGraph: {
    title: "Printable A4 Revision & Cornell Notes Maker",
    description: "Create clean printable A4 Cornell Notes or 2-Column Exam Formula Cheat-Sheets and save directly as PDF — 100% offline for students.",
    url: "/tools/revision-sheet-maker",
    type: "website",
  },
};

export default function RevisionSheetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
